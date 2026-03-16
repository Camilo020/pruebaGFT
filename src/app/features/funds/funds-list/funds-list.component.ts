import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
  computed,
} from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  AbstractControl,
  ValidatorFn,
} from '@angular/forms';
import { Fondo, MetodoNotificacion } from '../../../core/models/fund.model';
import { FundsService } from '../../../core/services/funds.service';
import { UserStore } from '../../../core/services/user-store.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LogService } from '../../../core/services/log.service';
import { FundCardComponent } from '../fund-card/fund-card.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { CurrencyCopPipe } from '../../../shared/pipes/currency-cop.pipe';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-funds-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FundCardComponent,
    ModalComponent,
    CurrencyCopPipe,
    EmptyStateComponent,
  ],
  templateUrl: './funds-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FundsListComponent implements OnInit {
  private readonly fundsService = inject(FundsService);
  private readonly userStore = inject(UserStore);
  private readonly notificationService = inject(NotificationService);
  private readonly logService = inject(LogService);
  private readonly fb = inject(FormBuilder);

  protected readonly fondos = signal<Fondo[]>([]);
  protected readonly cargando = signal<boolean>(false);
  protected readonly modalSuscripcionVisible = signal<boolean>(false);
  protected readonly modalCancelacionVisible = signal<boolean>(false);
  protected readonly fondoSeleccionado = signal<Fondo | null>(null);
  protected readonly procesando = signal<boolean>(false);

  protected readonly saldoDisponible = computed(() => this.userStore.saldoDisponible());

  /** Monto real invertido del fondo seleccionado — usado en el modal de cancelacion */
  protected readonly montoInvertidoDelFondo = computed(() => {
    const fondo = this.fondoSeleccionado();
    if (!fondo) return 0;
    return (
      this.userStore.fondosSuscritos().find((f) => f.fondoId === fondo.id)?.montoInvertido ?? 0
    );
  });

  protected readonly formularioSuscripcion = this.fb.group({
    metodoNotificacion: ['email' as MetodoNotificacion, Validators.required],
    montoInversion: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {
    this.cargarFondos();
  }

  protected estaSubscrito(fondoId: number): boolean {
    return this.userStore.estaSubscrito(fondoId);
  }

  protected abrirModalSuscripcion(fondo: Fondo): void {
    if (this.userStore.saldoDisponible() < fondo.montoMinimo) {
      this.notificationService.mostrarError(
        `No tiene saldo suficiente para vincularse al fondo ${fondo.nombre}`,
      );
      return;
    }
    this.fondoSeleccionado.set(fondo);
    const montoControl = this.formularioSuscripcion.get('montoInversion');
    montoControl?.setValidators(this.validadoresMontoInversion(fondo.montoMinimo));
    montoControl?.setValue(fondo.montoMinimo);
    montoControl?.markAsUntouched();
    this.formularioSuscripcion.get('metodoNotificacion')?.setValue('email');
    this.modalSuscripcionVisible.set(true);
  }

  protected abrirModalCancelacion(fondo: Fondo): void {
    this.fondoSeleccionado.set(fondo);
    this.modalCancelacionVisible.set(true);
  }

  protected cerrarModalSuscripcion(): void {
    this.modalSuscripcionVisible.set(false);
    this.fondoSeleccionado.set(null);
  }

  protected cerrarModalCancelacion(): void {
    this.modalCancelacionVisible.set(false);
    this.fondoSeleccionado.set(null);
  }

  protected confirmarSuscripcion(): void {
    const fondo = this.fondoSeleccionado();
    if (!fondo || this.formularioSuscripcion.invalid) return;

    const metodo = this.formularioSuscripcion.value.metodoNotificacion as MetodoNotificacion;
    const monto = Number(this.formularioSuscripcion.value.montoInversion);
    this.procesando.set(true);

    this.fundsService.suscribirFondo(fondo, metodo, monto).subscribe({
      next: () => {
        this.procesando.set(false);
        this.cerrarModalSuscripcion();
        this.notificationService.mostrarExito(
          `Te suscribiste exitosamente al fondo ${fondo.nombre}`,
        );
        this.logService.debug('Suscripción exitosa', { fondoId: fondo.id, monto });
      },
      error: (err: unknown) => {
        this.procesando.set(false);
        this.notificationService.mostrarError('Ocurrió un error al procesar la suscripción');
        this.logService.error('Error al suscribir fondo', err);
      },
    });
  }

  protected confirmarCancelacion(): void {
    const fondo = this.fondoSeleccionado();
    if (!fondo) return;

    this.procesando.set(true);

    this.fundsService.cancelarSuscripcion(fondo.id).subscribe({
      next: () => {
        this.procesando.set(false);
        this.cerrarModalCancelacion();
        this.notificationService.mostrarExito(`Cancelaste la suscripción al fondo ${fondo.nombre}`);
        this.logService.debug('Cancelación exitosa', { fondoId: fondo.id });
      },
      error: (err: unknown) => {
        this.procesando.set(false);
        this.notificationService.mostrarError('Ocurrió un error al cancelar la suscripción');
        this.logService.error('Error al cancelar suscripción', err);
      },
    });
  }

  /** Validadores dinamicos para el campo montoInversion */
  private validadoresMontoInversion(montoMinimo: number): ValidatorFn[] {
    return [Validators.required, Validators.min(montoMinimo), this.validarMaximoSaldo()];
  }

  /** Validador que comprueba que el monto no supere el saldo disponible */
  private validarMaximoSaldo(): ValidatorFn {
    return (control: AbstractControl) => {
      const valor = Number(control.value);
      const saldo = this.userStore.saldoDisponible();
      return valor > saldo ? { maxSaldo: { saldo, valor } } : null;
    };
  }

  private cargarFondos(): void {
    this.cargando.set(true);
    this.fundsService.getFondos().subscribe({
      next: (fondos) => {
        this.fondos.set(fondos);
        this.cargando.set(false);
        this.logService.debug('Fondos cargados', { cantidad: fondos.length });
      },
      error: (err: unknown) => {
        this.cargando.set(false);
        this.notificationService.mostrarError('Error al cargar los fondos disponibles');
        this.logService.error('Error al cargar fondos', err);
      },
    });
  }
}

import { Usuario } from '../../app/core/models/user.model';
import { SALDO_INICIAL } from '../../app/core/constants/app.constants';

export const MOCK_USER: Usuario = {
  id: 'user-001',
  nombre: 'Cliente BTG',
  saldo: SALDO_INICIAL,
  metodoNotificacion: 'email',
};

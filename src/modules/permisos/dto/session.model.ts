import { IBeneficiary, ISession, ISessionData } from '@banmedica-org/banmedica-main-libs/dist/session/session.types';

export interface ISessionBeneficiaryNew extends IBeneficiary {
  parentesco: string;
  telefono: string | null;
  apodo: string | null;
}
export interface ISessionDataNew extends ISessionData {
  apodo: string;
  planBeneficio: string;
  origin: string;
  sucursal: { codigo: string; nombre: string };
  telefono: string | null;
  beneficiarios: IBeneficiary[];
}
export interface ISessionNew {
  sessionID: string;
  data: ISessionDataNew;
  token: string;
}

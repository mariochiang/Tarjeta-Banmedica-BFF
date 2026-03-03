import { UFDto } from '../dto/uf.dto';
import { UF } from '../entities/coreuf.entity';

export const dbUFToDto = (dbUf: UF): UFDto => {
  return {
    exchange: dbUf.EXCHANGE,
  };
};

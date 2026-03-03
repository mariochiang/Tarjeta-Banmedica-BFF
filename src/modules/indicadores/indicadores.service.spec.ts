import { IndicadoresService } from "./indicadores.service";

import { Test, TestingModule } from '@nestjs/testing';
import { IndicadoresProvider } from "./providers/indicadores.provider";
import { AppLogger } from "@banmedica-org/banmedica-libs-logger-nest";

describe('IndicadoresService', () => {
  let indicadoresService;
  let indicadoresProviderMock = {
    getUtmOfMonth: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
        providers: [
          IndicadoresService,
          { provide: IndicadoresProvider, useValue: indicadoresProviderMock },
          AppLogger
        ],
      }).compile();
      indicadoresService = await moduleRef.resolve(IndicadoresService);
  });

  describe('getUtmOfMonth', () => {
    it('should return an utm value in the happy path', async () => {
      const expected = '67';
      (indicadoresProviderMock.getUtmOfMonth).mockResolvedValue(expected);

      const result = await indicadoresService.getUtmFromCore(1);
      expect(result.exchange).toBe(expected);
    });
  });
});
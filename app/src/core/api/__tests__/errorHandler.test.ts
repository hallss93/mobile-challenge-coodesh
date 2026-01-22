import { describe, expect, it } from 'vitest';

import { mapHttpError } from '../errorHandler';

describe('mapHttpError', () => {
  it('retorna mensagem da resposta quando for erro axios com body', () => {
    const error = {
      isAxiosError: true,
      response: {
        status: 404,
        data: {
          message: 'Nao encontrado',
        },
      },
      message: 'Request failed',
      config: {},
      toJSON: () => ({}),
    };

    const mapped = mapHttpError(error);

    expect(mapped).toEqual({ message: 'Nao encontrado', status: 404 });
  });

  it('usa message padrão ao não ter body', () => {
    const error = {
      isAxiosError: true,
      response: {
        status: 500,
      },
      message: 'Erro interno',
      config: {},
      toJSON: () => ({}),
    };

    const mapped = mapHttpError(error);

    expect(mapped).toEqual({ message: 'Erro interno', status: 500 });
  });

  it('trata erros nativos', () => {
    const error = new Error('boom');

    const mapped = mapHttpError(error);

    expect(mapped).toEqual({ message: 'boom' });
  });

  it('cai no fallback para valores desconhecidos', () => {
    const mapped = mapHttpError('algo estranho');

    expect(mapped).toEqual({ message: 'Erro desconhecido' });
  });
});

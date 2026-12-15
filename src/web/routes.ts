import { Router } from 'express';
import { localizarEstabelecimentoPorSlug } from '../config/estabelecimentos';

export const routes = Router();
routes.get('/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

routes.get('/e/:slug', (request, response) => {
  const estabelecimento = localizarEstabelecimentoPorSlug(request.params.slug);
  if (!estabelecimento?.ativo) {
    response.status(404).send('Estabelecimento não encontrado.');
    return;
  }

  response.render('estabelecimento', { nome: estabelecimento.nome });
});

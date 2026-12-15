export interface Estabelecimento {
  id: string;
  slug: string;
  nome: string;
  logo?: string;
  corPrincipal: string;
  tituloFormulario: string;
  descricaoFormulario: string;
  identificacaoPlanilha: string;
  linkGrupoWhatsapp: string;
  ativo: boolean;
}

const estabelecimentos: readonly Estabelecimento[] = [
  {
    id: 'loja-aurora',
    slug: 'loja-aurora',
    nome: 'Loja Aurora',
    corPrincipal: '#325d79',
    tituloFormulario: 'Bem-vindo à Loja Aurora',
    descricaoFormulario: 'Fique em contato com a Loja Aurora.',
    identificacaoPlanilha: 'planilha-ficticia-aurora',
    linkGrupoWhatsapp: 'https://example.invalid/grupo-aurora',
    ativo: true,
  },
  {
    id: 'loja-horizonte',
    slug: 'loja-horizonte',
    nome: 'Loja Horizonte',
    corPrincipal: '#8a6142',
    tituloFormulario: 'Bem-vindo à Loja Horizonte',
    descricaoFormulario: 'Fique em contato com a Loja Horizonte.',
    identificacaoPlanilha: 'planilha-ficticia-horizonte',
    linkGrupoWhatsapp: 'https://example.invalid/grupo-horizonte',
    ativo: true,
  },
  {
    id: 'loja-inativa',
    slug: 'loja-inativa',
    nome: 'Loja Inativa',
    corPrincipal: '#555555',
    tituloFormulario: 'Bem-vindo à Loja Inativa',
    descricaoFormulario: 'Fique em contato com a Loja Inativa.',
    identificacaoPlanilha: 'planilha-ficticia-inativa',
    linkGrupoWhatsapp: 'https://example.invalid/grupo-inativo',
    ativo: false,
  },
];

export function localizarEstabelecimentoPorSlug(slug: string): Estabelecimento | undefined {
  return estabelecimentos.find(estabelecimento => estabelecimento.slug === slug);
}

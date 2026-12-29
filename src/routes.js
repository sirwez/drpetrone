import HomePage from './pages/HomePage.vue'
import TeleconsultaPage from './pages/TeleconsultaPage.vue'
import SobrePage from './pages/SobrePage.vue'
import BlogPage from './pages/BlogPage.vue'
import AcademicoPage from './pages/AcademicoPage.vue'
import CheckupPage from './pages/CheckupPage.vue'
import RenovacaoPage from './pages/RenovacaoPage.vue'
import DevolucaoPage from './pages/DevolucaoPage.vue'
import PrivacidadePage from './pages/PrivacidadePage.vue'
import BioPage from './pages/BioPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'

const page = (path, component, title, description, extra = {}) => ({
  path,
  component,
  title,
  description,
  ...extra,
})

export const pages = [
  page(
    '/',
    HomePage,
    'Consulta médica online para adultos e idosos',
    'Médico generalista. Consulta por vídeo em todo o Brasil para avaliação de sintomas, exames, prevenção e acompanhamento da saúde.',
  ),
  page(
    '/teleconsulta/',
    TeleconsultaPage,
    'Teleconsulta: como funciona',
    'Entenda o atendimento médico online, quem pode agendar, as etapas e as condições da consulta.',
  ),
  page(
    '/sobre/',
    SobrePage,
    'Sobre o médico',
    'Conheça a formação, trajetória e atuação do Dr. Petrone Bandeira, médico generalista formado pela UFPI.',
  ),
  page(
    '/blog/',
    BlogPage,
    'Blog de saúde',
    'Conteúdos educativos sobre consulta, sintomas, exames, prevenção e medicamentos.',
  ),
  page(
    '/academico/',
    AcademicoPage,
    'Pesquisa e consultoria acadêmica',
    'Consultoria em análise de dados e pesquisa em saúde, publicações e livro em preparação.',
  ),
  page(
    '/check-up/',
    CheckupPage,
    'Check-up e prevenção',
    'Saiba como uma avaliação médica pode ajudar a organizar seus cuidados de prevenção.',
  ),
  page(
    '/renovacao-de-receita/',
    RenovacaoPage,
    'Acompanhamento e renovação de receita',
    'Entenda como funciona a avaliação médica de medicamentos e receitas.',
  ),
  page(
    '/devolucao/',
    DevolucaoPage,
    'Cancelamento e devolução',
    'Entenda as condições da consulta, remarcação, devolução e retorno.',
  ),
  page(
    '/privacidade/',
    PrivacidadePage,
    'Privacidade',
    'Informações sobre navegação e canais externos de contato.',
  ),
  page(
    '/bio/',
    BioPage,
    'Links e contato',
    'Consulta médica online com o Dr. Petrone Bandeira. Encontre os links para atendimento e informações.',
    { bioPage: true },
  ),
]
export const notFoundPage = page(
  '/404.html',
  NotFoundPage,
  'Página não encontrada',
  'Página indisponível.',
  { notFound: true },
)
export function getPage(path) {
  const normalized = path.endsWith('/') ? path : path + '/'
  return pages.find((p) => p.path === normalized) ?? notFoundPage
}

// Centralize as informações que precisam de confirmação do médico.
export const site = {
  name: 'Dr. Petrone Bandeira',
  legalName: 'Petrone Bandeira dos Santos Júnior',
  crm: 'CRM-PI 12781',
  phone: '5586994137401',
  phoneDisplay: '(86) 99413-7401',
  email: 'doutorpetrone@gmail.com',
  instagram: 'https://www.instagram.com/doutor.petrone/',
  tiktok: 'https://www.tiktok.com/@doutor.petrone',
  cfm: 'https://portal.cfm.org.br/busca-medicos/',
  regulations: 'https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2023/2336_2023.pdf',
  originalSite: (process.env.BLOG_SOURCE || 'https://doutorpetrone.com.br').replace(/\/$/, ''),
  // Preencha apenas com o valor confirmado, em reais (ex.: 150.00).
  // Não há valor divulgado no site original. null exibe informação de contato.
  price: process.env.CONSULTATION_PRICE ? Number(process.env.CONSULTATION_PRICE) : null,
  indexable: process.env.SITE_INDEXABLE === 'true',
  origin: (process.env.SITE_URL || '').replace(/\/$/, ''),
}

if (site.price !== null && (!Number.isFinite(site.price) || site.price <= 0)) {
  throw new Error('CONSULTATION_PRICE deve ser um número positivo, em reais.')
}
if (site.indexable && (!site.origin || !/^https:\/\//.test(site.origin))) {
  throw new Error('Informe SITE_URL com HTTPS antes de habilitar indexação.')
}

export const priceLabel = site.price === null
  ? 'Valor informado pelo WhatsApp'
  : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(site.price)

export function whatsapp(message = 'Olá, Dr. Petrone! Gostaria de saber o valor e os horários disponíveis para uma consulta.') {
  return 'https://wa.me/' + site.phone + '?text=' + encodeURIComponent(message)
}

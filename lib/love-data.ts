// =====================================================================
//  CONFIGURAÇÃO — edite tudo aqui para personalizar a experiência.
// =====================================================================

// Nome de quem vai receber a carta
export const RECIPIENT_NAME = 'Serena'

// Data em que vocês começaram (formato: ano, mês (0-11), dia, hora, minuto)
// Configurado para 02 de junho. Ajuste o ano se necessário.
export const RELATIONSHIP_START = new Date(2026, 5, 2, 0, 0, 0)

// Caminho do arquivo de música (coloque seu .mp3 em /public e atualize aqui)
export const MUSIC_SRC = '/music/pecado.m4a'

// Mensagem secreta (botão "Abra se tiver coragem")
export const SECRET_MESSAGE = {
  title: 'Só entre nós dois',
  body: 'Se você chegou até aqui, é porque teve coragem. Então saiba: eu escolheria você de novo, em qualquer vida, em qualquer tempo. Você é o meu lugar favorito no mundo.',
}

// Mensagem final do último slide
export const FINAL_MESSAGE = {
  title: 'Eu Te Amo',
  body: 'Obrigado por transformar meus dias em momentos inesquecíveis. Você é a melhor parte da minha vida.',
}

export interface Slide {
  id: number
  chapter: string
  title: string
  text: string
  // Adicione o caminho da foto depois (ex: '/photos/foto-1.jpg')
  image?: string
}

// Os 10 capítulos. Troque títulos, textos e adicione as fotos quando quiser.
export const SLIDES: Slide[] = [
  {
    id: 1,
    chapter: 'Capítulo I',
    title: 'Quero que você entenda algo, meu amor',
    text: 'Eu quero que você entenda uma coisa, meu amor, meu xuxuzinho. Sei que já falei sobre os meus sentimentos diversas vezes, e talvez eu não saiba usar as palavras mais bonitas do mundo — mas saiba que você sempre vai ouvir isso de mim. Sempre.',
    image: '/images/image (1).png',
  },
  {
    id: 2,
    chapter: 'Capítulo II',
    title: 'A pessoa mais importante da minha vida',
    text: 'Você é a pessoa mais importante que já conheci em toda a minha vida, Serena. Desde o primeiro momento em que te conheci, enxerguei algo em você que mudou completamente tudo dentro de mim — como se o mundo tivesse ganhado uma nova cor.',
    image: '/images/image (2).png',
  },
  {
    id: 3,
    chapter: 'Capítulo III',
    title: 'Encontrei minha alma gêmea',
    text: 'Agora que estamos juntos, percebi com toda a certeza que encontrei a minha alma gêmea. Já te disse isso diversas vezes, e te digo de novo sem nenhum cansaço: nunca vou me cansar de me declarar para você. O que eu sinto por você é maior do que qualquer palavra consegue alcançar.',
    image: '/images/image (3).png',
  },
  {
    id: 4,
    chapter: 'Capítulo IV',
    title: 'Você está em cada pensamento meu',
    text: 'Talvez pareça cedo demais pensar nisso — mas todos os dias em que acordo, o meu primeiro pensamento é você. A minha saudade é enorme, e a distância só me faz ter mais certeza do que sinto. Você vive dentro de mim, Serena.',
    image: '/images/image (4).png',
  },
  {
    id: 5,
    chapter: 'Capítulo V',
    title: 'Sonhando com o nosso futuro',
    text: 'Todos os dias me imagino como o nosso futuro pode ser perfeito: a gente morando juntos, realizando nossos sonhos lado a lado, construindo uma vida bonita com tudo o que sempre quisemos. Esse sonho me aquece o coração todos os dias.',
    image: '/images/image (5).png',
  },
  {
    id: 6,
    chapter: 'Capítulo VI',
    title: 'Uma família linda nos espera',
    text: 'Me imagino todo dia acordando ao seu lado. Me imagino a gente tendo uma família linda — a nossa pequena com os cachinhos lindos, do jeitinho que a gente já conversou. Me imagino acordando de madrugada para cuidar dela juntos, e saindo em família nos finais de semana.',
    image: '/images/image (6).png',
  },
  {
    id: 7,
    chapter: 'Capítulo VII',
    title: 'São tantos sonhos que você nem imagina',
    text: 'Tenho tantas coisas que quero viver com você que seria impossível colocar em palavras. São tantos planos, tantos momentos, tantos sonhos que você ainda nem imagina o quanto eu te amo de verdade. Você é o meu lar, onde quer que esteja.',
    image: '/images/image (7).png',
  },
  {
    id: 8,
    chapter: 'Capítulo VIII',
    title: 'As minhas promessas para você',
    text: 'Quero que você saiba mais uma vez: enquanto você estiver ao meu lado, eu prometo ser o seu companheiro, fiel, amigo, protetor — alguém que vai cuidar de você com tudo o que tenho. Essa não é uma promessa vazia. É uma escolha que faço todos os dias.',
    image: '/images/image.webp',
  },
  {
    id: 9,
    chapter: 'Capítulo IX',
    title: 'Até o fim do ano, estarei com você',
    text: 'Sei que estou fazendo planos cedo demais, mas meu coração não consegue esperar. Prometo que até o fim do ano eu vou até você — e a gente vai realizar tudo o que planejamos. E quem sabe, talvez a gente já possa começar a morar juntos e terminar o que a gente começou.',
    image: '/images/image22.webp',
  },
  {
    id: 10,
    chapter: 'Capítulo X',
    title: 'Te amo muito, Serena',
    text: 'Fiz isso de coração aberto, com todo o amor que tenho. Espero que você goste, mesmo que não seja nada que você já não saiba, meu amor. Mas algumas coisas precisam ser ditas — e repetidas — para nunca serem esquecidas. Te amo muito, Serena. Sempre.',
    image: '/images/Captura_de_tela_2026-06-06_023437.png',
  },
]

export const LOADING_MESSAGES = [
  'Carregando memórias...',
  'Reunindo momentos especiais...',
  'Organizando os nossos melhores momentos...',
  'Preparando algo feito com amor...',
]

import type { Locale } from '@/i18n/routing';

export type CaseConclusion = {
  title: string;
  text: string;
};

export type CaseLandingStory = {
  before: string;
  conclusions: CaseConclusion[];
  close: string;
  whatsapp: string;
  heroVideo?: string;
  heroPoster?: string;
};

export type CaseLandingLabels = {
  beforeEyebrow: string;
  beforeTitle: string;
  conclusionsEyebrow: string;
  conclusionsTitle: string;
  closeTitle: string;
  otherTitle: string;
  instagram: string;
  ctaTitle: string;
};

const labels: Record<Locale, CaseLandingLabels> = {
  es: {
    beforeEyebrow: 'El punto de partida',
    beforeTitle: 'Cómo llegó el cliente',
    conclusionsEyebrow: 'En sus palabras',
    conclusionsTitle: 'Lo que concluye el cliente',
    closeTitle: 'La conclusión',
    otherTitle: 'Otros casos',
    instagram: 'Ver Instagram',
    ctaTitle: '¿Quieres un resultado así de claro?',
  },
  en: {
    beforeEyebrow: 'Where they started',
    beforeTitle: 'How the client arrived',
    conclusionsEyebrow: 'In their words',
    conclusionsTitle: 'What the client concludes',
    closeTitle: 'The conclusion',
    otherTitle: 'Other cases',
    instagram: 'View Instagram',
    ctaTitle: 'Want a result this clear?',
  },
};

const stories: Record<string, Record<Locale, CaseLandingStory>> = {
  'clinicas-medicas-ogyne': {
    es: {
      before:
        'Clínicas Médicas Ogyne necesitaba atraer pacientes nuevas y renovar la forma en que se comunicaba. La publicidad genérica no estaba llenando la agenda con gente que llegara por primera vez.',
      conclusions: [
        {
          title: 'Pacientes nuevas en el día a día',
          text: 'De cada 10 pacientes que reciben al día, 3 o 4 son nuevas. Esa es la cifra con la que resumen el cambio.',
        },
        {
          title: 'Publicidad y contenido que atraen',
          text: 'Destacan la publicidad personalizada, las ideas frescas y un contenido que llama la atención de quien todavía no es paciente.',
        },
        {
          title: 'Un equipo que no suelta el trabajo',
          text: 'Recomiendan al equipo por ser responsable, estar pendiente todos los días y empujarlas a competir.',
        },
      ],
      close:
        'La conclusión de Ogyne cabe en tres ideas: pacientes nuevas de forma constante, comunicación que atrae y un acompañamiento que se nota cada día.',
      whatsapp:
        'Hola, vi el caso de Clínicas Médicas Ogyne y quiero un resultado parecido para mi negocio.',
      heroVideo: '/assets/casos/testimonio-ogyne.mp4',
      heroPoster: '/assets/casos/testimonio-ogyne.jpg',
    },
    en: {
      before:
        'Clínicas Médicas Ogyne needed new patients and a fresher way to communicate. Generic advertising was not filling the schedule with people coming in for the first time.',
      conclusions: [
        {
          title: 'New patients, day after day',
          text: 'Out of every 10 patients they see in a day, 3 or 4 are new. That is the number they use to describe the change.',
        },
        {
          title: 'Advertising and content that attract',
          text: 'They highlight the personalized advertising, the fresh ideas, and content that catches people who are not patients yet.',
        },
        {
          title: 'A team that stays on it',
          text: 'They recommend the team for being responsible, checking in every day, and pushing them to compete.',
        },
      ],
      close:
        'Ogyne’s conclusion fits in three ideas: a steady flow of new patients, communication that attracts, and support that shows up every day.',
      whatsapp:
        'Hi, I saw the Clínicas Médicas Ogyne case and I want a similar result for my business.',
      heroVideo: '/assets/casos/testimonio-ogyne.mp4',
      heroPoster: '/assets/casos/testimonio-ogyne.jpg',
    },
  },
  'ink-express': {
    es: {
      before:
        'Ink Express no lograba un mayor alcance ni salir de su mercado local. La marca existía, pero no estaba llegando a clientes nuevos a nivel nacional.',
      conclusions: [
        {
          title: 'De la tienda a todo el país',
          text: 'El límite que describen al inicio era el alcance. Hoy hablan de expansión nacional, no solo de más publicaciones.',
        },
        {
          title: 'Una cartera mucho más grande',
          text: 'Reportan un crecimiento de hasta un 200% y una cartera de clientes hasta 9 veces más grande.',
        },
        {
          title: 'Compromiso y criterio',
          text: 'Valoran el compromiso del equipo y las sugerencias de tecnología y marketing, además de la presencia de marca.',
        },
      ],
      close:
        'La conclusión de Ink Express es de escala: más alcance, una cartera varias veces mayor y una marca que ya se reconoce fuera de la tienda.',
      whatsapp:
        'Hola, vi el caso de Ink Express y quiero hablar sobre el alcance de mi negocio.',
      heroVideo: '/assets/casos/testimonio-ink-express.mp4',
      heroPoster: '/assets/casos/testimonio-ink-express.jpg',
    },
    en: {
      before:
        'Ink Express could not get wider reach or move beyond its local market. The brand existed, but it was not reaching new customers nationwide.',
      conclusions: [
        {
          title: 'From the shop to the whole country',
          text: 'The limit they describe at the start is reach. Today they talk about national expansion, not just more posts.',
        },
        {
          title: 'A much larger client base',
          text: 'They report growth of up to 200% and a client base up to 9 times larger.',
        },
        {
          title: 'Commitment and judgment',
          text: 'They value the team’s commitment and the technology and marketing suggestions, along with brand presence.',
        },
      ],
      close:
        'Ink Express’s conclusion is about scale: more reach, a client base several times larger, and a brand that is recognized beyond the shop.',
      whatsapp: 'Hi, I saw the Ink Express case and I want to talk about reach for my business.',
      heroVideo: '/assets/casos/testimonio-ink-express.mp4',
      heroPoster: '/assets/casos/testimonio-ink-express.jpg',
    },
  },
  sendero: {
    es: {
      before:
        'Sendero llegó con poca presencia digital y sin un flujo constante de clientes nuevos. La marca no estaba convirtiendo visitas en conversaciones de venta.',
      conclusions: [
        {
          title: 'Confianza desde la primera reunión',
          text: 'Siguen por el enfoque estratégico, la creatividad y la confianza que se construyó en ese primer encuentro.',
        },
        {
          title: 'Más gente viendo la marca',
          text: 'El primer cambio que nombran es de visibilidad: más visualizaciones en sus redes.',
        },
        {
          title: 'Consultas que se vuelven clientes',
          text: 'El resultado que describen es más ventas, consultas reales y clientes nuevos.',
        },
      ],
      close:
        'La conclusión de Sendero une las dos partes del trabajo: una marca que se ve más y un flujo de consultas que termina en clientes.',
      whatsapp:
        'Hola, vi el caso de Sendero y quiero convertir más visitas en clientes.',
      heroVideo: '/assets/casos/testimonio-sendero.mp4',
    },
    en: {
      before:
        'Sendero arrived with little digital presence and no steady flow of new clients. The brand was not turning views into sales conversations.',
      conclusions: [
        {
          title: 'Trust from the first meeting',
          text: 'They stay for the strategic approach, the creativity, and the trust built in that first conversation.',
        },
        {
          title: 'More people seeing the brand',
          text: 'The first change they name is visibility: more views on their social channels.',
        },
        {
          title: 'Inquiries that become clients',
          text: 'The result they describe is more sales, real inquiries, and new clients.',
        },
      ],
      close:
        'Sendero’s conclusion joins both sides of the work: a brand that gets seen more, and a flow of inquiries that turns into clients.',
      whatsapp: 'Hi, I saw the Sendero case and I want to turn more views into clients.',
      heroVideo: '/assets/casos/testimonio-sendero.mp4',
    },
  },
};

export function caseLandingLabels(locale: string): CaseLandingLabels {
  return locale === 'en' ? labels.en : labels.es;
}

export function getCaseLanding(slug: string, locale: string): CaseLandingStory | undefined {
  const story = stories[slug];
  if (!story) return undefined;
  return locale === 'en' ? story.en : story.es;
}

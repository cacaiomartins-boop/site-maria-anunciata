// Temas atendidos (cards do carrossel e páginas /terapia/:slug). Baseado no perfil do Doctoralia e na conversa.
export type Theme = {
  slug: string;
  icon: "heart" | "link" | "wind" | "sprout" | "users" | "compass" | "sun" | "cloud";
  label: string;
  question: string; // título do card (com *itálico*)
  summary: string;
  cta: string;
  page: {
    h1a: string;
    h1b: string; // linha 2 em itálico
    intro: string;
    recognize: string[];
    ways: { title: string; text: string }[];
    approach: string;
    faq: { q: string; a: string }[];
  };
};

export const themes: Theme[] = [
  {
    slug: "dependencia-emocional",
    icon: "link",
    label: "Dependência emocional",
    question: "Você *precisa do outro* para se sentir inteiro?",
    summary: "Relações em que você se anula, cede demais ou teme ficar sozinho. Um caminho para recuperar a sua voz.",
    cta: "Conversar sobre isso",
    page: {
      h1a: "Amar não precisa doer",
      h1b: "nem fazer você se perder.",
      intro:
        "A dependência emocional pode aparecer no casamento, na família, entre amigos ou no trabalho. A terapia ajuda a fortalecer a autoconfiança e a fazer escolhas com mais autonomia e sentido.",
      recognize: [
        "Você faz de tudo para não perder a pessoa, mesmo quando isso te machuca.",
        "Sente que sozinho não consegue decidir, ou que a sua opinião vale menos.",
        "Fica obcecado por alguém que não corresponde, e sem interesse por quem quer estar com você.",
        "Passa de uma relação difícil para outra parecida.",
      ],
      ways: [
        { title: "Entender o padrão", text: "Olhar para a história que se repete e compreender de onde ela vem." },
        { title: "Fortalecer a autoconfiança", text: "Reconhecer o seu valor sem depender da aprovação do outro." },
        { title: "Escolher com liberdade", text: "Construir vínculos em que você pode ser inteiro, sem medo de perder." },
      ],
      approach:
        "Dedico minha pesquisa e minha prática clínica às dinâmicas de dependência afetivo-emocional, sejam conjugais, familiares, sociais ou profissionais. O objetivo é sempre a sua autonomia: confiar em si e realizar escolhas genuínas.",
      faq: [
        { q: "Dependência emocional é amar demais?", a: "Não. Amar é diferente de se anular. Na dependência, a pessoa abre mão de si para manter o vínculo. Na terapia, trabalhamos para que o afeto não custe a sua identidade." },
        { q: "Posso fazer terapia mesmo estando na relação?", a: "Sim. Muitas pessoas começam ainda dentro do relacionamento. O foco é você, e o que fizer sentido a partir daí é decisão sua." },
      ],
    },
  },
  {
    slug: "relacionamentos-e-separacao",
    icon: "heart",
    label: "Relacionamentos e términos",
    question: "O fim de uma relação *deixou tudo fora do lugar?*",
    summary: "Términos, separações e relações que machucam. Espaço para se reorganizar e seguir com mais clareza.",
    cta: "Quero cuidar de mim",
    page: {
      h1a: "Depois de uma separação,",
      h1b: "é possível se reencontrar.",
      intro:
        "Terminar uma relação, ou perceber que ela faz mal, mexe com a identidade, com a rotina e com os planos. A terapia oferece um lugar seguro para atravessar esse período e reconstruir os próprios caminhos.",
      recognize: [
        "Você revive a conversa final e não consegue virar a página.",
        "Sente que perdeu a referência de quem era sem o outro.",
        "Percebe sinais de uma relação tóxica, mas não sabe como sair ou o que fazer depois.",
        "Tem medo de repetir a mesma história.",
      ],
      ways: [
        { title: "Acolher a dor", text: "Dar espaço ao que você sente, no seu tempo, sem pressa para melhorar." },
        { title: "Reorganizar a vida", text: "Retomar rotina, vínculos e planos com mais segurança." },
        { title: "Aprender com a história", text: "Entender o que você quer e o que não aceita mais em uma relação." },
      ],
      approach:
        "Acompanho términos, separações e relações difíceis com escuta cuidadosa e ética. Não tenho pressa nem julgamento: o processo é conduzido junto com você, para que as próximas escolhas sejam mais livres.",
      faq: [
        { q: "Quanto tempo leva para superar uma separação?", a: "Não existe prazo certo. Cada pessoa tem o seu tempo, e a terapia ajuda a atravessar esse período com mais apoio." },
        { q: "O que é uma relação tóxica?", a: "É uma relação em que há desrespeito, controle ou desgaste constantes. Na terapia, ajudo você a reconhecer esses sinais e a decidir o que fazer." },
      ],
    },
  },
  {
    slug: "terapia-de-casal",
    icon: "users",
    label: "Terapia de casal",
    question: "Vocês *ainda conseguem conversar* de verdade?",
    summary: "Orientação para casais e famílias, com aprimoramento no Instituto Sedes. Dialogar de novo e construir acordos.",
    cta: "Conversar sobre isso",
    page: {
      h1a: "Dois jeitos de ser",
      h1b: "e um jeito novo de conversar.",
      intro:
        "A terapia de casal não procura culpados. Ela cria um espaço onde cada um é escutado, e onde o casal pode olhar para o que se repete e construir acordos que funcionem para os dois.",
      recognize: [
        "As conversas viram discussão, ou o silêncio toma conta.",
        "Vocês convivem, mas se sentem distantes.",
        "Há uma decisão importante a tomar e nenhum dos dois sabe como falar sobre ela.",
        "Querem se entender, mesmo que o caminho seja o de se separar com respeito.",
      ],
      ways: [
        { title: "Escutar o outro", text: "Criar um diálogo em que cada um pode falar sem ser interrompido." },
        { title: "Entender os padrões", text: "Perceber o que se repete na relação e o que cada um traz da própria história." },
        { title: "Combinar acordos", text: "Definir o que é possível e importante para os dois, com clareza." },
      ],
      approach:
        "Tenho aprimoramento no Instituto Sedes Sapientiae em Terapia de Casal e Orientação Familiar. Conduzo as sessões com ética e imparcialidade, por videochamada, para que o casal participe do conforto da sua casa.",
      faq: [
        { q: "O casal precisa estar de acordo para começar?", a: "O ideal é que os dois queiram participar, mas o primeiro contato pode ser feito por um só, para entender como funciona." },
        { q: "A terapia de casal serve para quem está pensando em se separar?", a: "Sim. Ela pode ajudar a decidir com clareza e, se for o caso, a se separar de forma respeitosa." },
      ],
    },
  },
  {
    slug: "ansiedade-panico-fobias",
    icon: "wind",
    label: "Ansiedade, pânico e fobias",
    question: "A sua mente *não desliga* nem quando você quer?",
    summary: "Preocupação constante, medo e sensação de perder o controle. Ferramentas para voltar a respirar com mais calma.",
    cta: "Quero cuidar de mim",
    page: {
      h1a: "Dá para viver",
      h1b: "com a mente mais leve.",
      intro:
        "A ansiedade, o pânico e as fobias têm efeitos reais no corpo e na rotina. Na terapia, você entende o que está por trás e aprende a lidar com isso de um jeito mais tranquilo.",
      recognize: [
        "Os pensamentos aceleram e você não consegue parar de antecipar o pior.",
        "Evita lugares, pessoas ou situações por medo de passar mal.",
        "Sente o corpo reagir antes de entender o que está acontecendo.",
        "Percebe que a preocupação atrapalha o sono, o trabalho ou as relações.",
      ],
      ways: [
        { title: "Entender os gatilhos", text: "Identificar o que dispara a ansiedade e o que ela tenta proteger." },
        { title: "Ferramentas práticas", text: "Aprender formas de acalmar o corpo e a mente no dia a dia." },
        { title: "Novos jeitos de lidar", text: "Construir uma relação mais tranquila com o medo e a incerteza." },
      ],
      approach:
        "Acompanho transtornos de ansiedade, pânico e fobias com escuta cuidadosa, respeitando o seu tempo. Como uma paciente já escreveu, aprender a lidar com a ansiedade muda a forma de viver o dia a dia.",
      faq: [
        { q: "A terapia online ajuda na ansiedade?", a: "Sim. Conversar de um lugar seguro, como a sua casa, muitas vezes facilita o início do processo." },
        { q: "Preciso de medicação?", a: "A avaliação de medicação é feita por médico. Se for o caso, posso orientar a procurar esse apoio, e a terapia segue junto." },
      ],
    },
  },
  {
    slug: "luto-e-perdas",
    icon: "sprout",
    label: "Luto e perdas",
    question: "Como seguir *depois de uma perda?*",
    summary: "Acolhimento humanizado, no tempo de cada um, para atravessar a perda e reconstruir significados.",
    cta: "Conversar sobre isso",
    page: {
      h1a: "A saudade não tem prazo,",
      h1b: "mas você não precisa atravessá-la só.",
      intro:
        "O luto pode vir pela morte de alguém, por uma separação, uma mudança ou o fim de uma fase. Ofereço um suporte humanizado, pautado no respeito, no tempo individual e no acolhimento de que você precisa.",
      recognize: [
        "A perda aconteceu há dias ou há anos, e ainda dói do mesmo jeito.",
        "Você sente culpa, raiva ou vazio e não sabe com quem falar.",
        "Todos esperam que você já esteja bem.",
        "Percebe que a vida segue, mas você se sente parado.",
      ],
      ways: [
        { title: "Acolher o que você sente", text: "Dar lugar à tristeza, à saudade e a tudo o que vier, sem pressa." },
        { title: "Respeitar o seu tempo", text: "Cada luto é único. Não há etapas certas nem prazo para terminar." },
        { title: "Reconstruir significados", text: "Encontrar novos sentidos para a vida depois da perda." },
      ],
      approach:
        "O acolhimento no luto é um dos focos do meu trabalho. Tenho certificado em Prevenção do Suicídio e Luto e atuo também com familiares que enfrentam essas situações.",
      faq: [
        { q: "É normal sentir que não passa?", a: "Sim. O luto não segue um calendário. A terapia ajuda a conviver com a perda de um jeito que permita viver novamente." },
        { q: "Posso procurar ajuda para um luto antigo?", a: "Pode. Perdas antigas, que nunca foram elaboradas, também merecem cuidado." },
      ],
    },
  },
  {
    slug: "adolescentes",
    icon: "compass",
    label: "Adolescentes",
    question: "Seu filho *está se descobrindo* e tudo ficou difícil?",
    summary: "Identidade, conflitos com a família e escolhas. Um espaço para o adolescente falar, com orientação aos pais.",
    cta: "Conversar sobre isso",
    page: {
      h1a: "Crescer é difícil,",
      h1b: "e ninguém precisa fazer isso sozinho.",
      intro:
        "Na adolescência, é natural questionar os pais, a sociedade e a si mesmo. Esse movimento ajuda a construir a identidade, mas pode vir com angústia, conflitos e dúvidas. A terapia oferece um lugar para ser escutado, sem julgamento.",
      recognize: [
        "Seu filho está mais fechado, irritado ou isolado.",
        "As conversas em casa viram briga.",
        "Há pressão por escolhas, desempenho, aparência ou grupo de amigos.",
        "Você, como pai ou mãe, quer ajudar e não sabe como.",
      ],
      ways: [
        { title: "Espaço próprio", text: "Um lugar em que o adolescente pode falar com liberdade e sigilo." },
        { title: "Autoafirmação saudável", text: "Fortalecer a identidade e a confiança para fazer escolhas." },
        { title: "Orientação à família", text: "Ajudar pais e responsáveis a entender essa fase e a dialogar melhor." },
      ],
      approach:
        "Atendo adolescentes e acredito que o cuidado funciona melhor quando a família também é olhada. Minha formação em Pedagogia e em Orientação Familiar no Instituto Sedes me ajuda a trabalhar com os dois lados.",
      faq: [
        { q: "O que os pais ficam sabendo das sessões?", a: "O sigilo vale para o adolescente. Combinamos com ele e com a família o que pode ser compartilhado, sempre com cuidado." },
        { q: "Você atende crianças?", a: "Não. Atendo adolescentes, adultos, casais e pessoas na terceira idade." },
      ],
    },
  },
  {
    slug: "terceira-idade",
    icon: "sun",
    label: "Terceira idade",
    question: "Esta fase da vida *também pode ser leve.*",
    summary: "Escuta para quem está envelhecendo e para as famílias. Saúde emocional, convívio e sentido.",
    cta: "Quero cuidar de mim",
    page: {
      h1a: "Cada fase da vida",
      h1b: "tem as suas vantagens.",
      intro:
        "Aposentadoria, perdas, mudanças no corpo e na rotina fazem parte da terceira idade. A terapia ajuda a cuidar da saúde emocional, manter os interesses e enxergar essa fase com mais leveza.",
      recognize: [
        "Você sente solidão, ou que perdeu o seu papel depois da aposentadoria.",
        "As mudanças no corpo e na rotina trazem medo ou tristeza.",
        "Há perdas recentes de pessoas queridas.",
        "A família quer ajudar e não sabe como se aproximar.",
      ],
      ways: [
        { title: "Respeito à história", text: "Cada pessoa tem uma trajetória e um modo próprio de viver a velhice." },
        { title: "Convívio e interesses", text: "Estimular atividades e relações que dão sentido ao dia a dia." },
        { title: "Olhar para os desafios", text: "Enfrentar as mudanças dessa fase com mais confiança." },
      ],
      approach:
        "Atendo pessoas na terceira idade com respeito à singularidade de cada uma. Também recebo familiares que buscam orientação para acompanhar um pai, uma mãe ou um avô.",
      faq: [
        { q: "Meu pai ou minha mãe não quer fazer terapia. O que fazer?", a: "Podemos começar com uma conversa com a família, para entender como se aproximar sem forçar. O desejo da pessoa é respeitado." },
        { q: "A terapia online é difícil para idosos?", a: "Costuma ser simples. Com um celular ou computador e um pouco de apoio no início, a maioria se adapta bem." },
      ],
    },
  },
  {
    slug: "depressao-e-estresse",
    icon: "cloud",
    label: "Estresse, tristeza e trauma",
    question: "Você *está cansado* de segurar tudo sozinho?",
    summary: "Depressão, estresse e experiências difíceis do passado. Acolhimento para recuperar energia e esperança.",
    cta: "Quero cuidar de mim",
    page: {
      h1a: "Você pode ser cuidado",
      h1b: "mesmo quando se acostumou a cuidar.",
      intro:
        "Cansaço, tristeza prolongada, estresse e marcas de experiências difíceis pedem atenção. A terapia é um espaço para entender o que se passa e recuperar o equilíbrio, aos poucos.",
      recognize: [
        "Falta energia, e coisas simples parecem pesadas.",
        "O estresse do trabalho ou da casa não dá trégua.",
        "Uma experiência difícil do passado ainda aparece no presente.",
        "Você quer melhorar, mas não sabe por onde começar.",
      ],
      ways: [
        { title: "Entender o que está acontecendo", text: "Dar nome ao que você sente e ao que está por trás disso." },
        { title: "Recuperar o equilíbrio", text: "Reorganizar rotina, limites e cuidados consigo." },
        { title: "Elaborar o vivido", text: "Dar um lugar às experiências difíceis, no seu ritmo." },
      ],
      approach:
        "Acompanho depressão, estresse e transtorno de estresse pós-traumático com escuta qualificada e atenção ao tempo de cada pessoa. Quando necessário, oriento a buscar também o apoio médico.",
      faq: [
        { q: "Terapia substitui o acompanhamento médico?", a: "Não. Em alguns casos o acompanhamento médico é necessário. A terapia pode caminhar junto, e eu oriento quando isso é recomendado." },
        { q: "E se eu estiver muito mal agora?", a: "Em emergência, ligue 188 (CVV, 24 horas) ou 192 (SAMU). Fale também com alguém de confiança. Você não precisa enfrentar isso sozinho." },
      ],
    },
  },
];

export const themeBySlug = (slug?: string) => themes.find((t) => t.slug === slug);

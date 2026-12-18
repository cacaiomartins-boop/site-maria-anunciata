// Temas e públicos atendidos (cartões da página inicial e páginas /terapia/:slug).
// group "tema" = o que ela trabalha; group "publico" = com quem ela trabalha. Baseado no Doctoralia e nas conversas.
export type Theme = {
  slug: string;
  group: "tema" | "publico";
  label: string;
  summary: string;
  seoTitle: string; // parte do título do Google (até ~42 caracteres; o nome vai depois, em seo.ts)
  seoDescription: string; // descrição do Google (até ~155 caracteres)
  eyebrow?: string; // rótulo acima do título da página (padrão: "Psicoterapia · <tema>")
  waMsg?: string; // mensagem do WhatsApp (padrão: "me identifiquei com o tema ...")
  page: {
    h1a: string;
    h1b: string; // linha 2 em itálico
    intro: string;
    recognize: string[];
    ways: { title: string; text: string }[];
    approach: string;
    faq: { q: string; a: string }[];
    // Bloco opcional de fusos horários (só a página "Brasileiros no exterior").
    zones?: {
      title: string; // aceita *itálico*
      intro: string;
      items: { place: string; cities: string; diff: string; hours: string }[];
      note: string;
    };
  };
};

export const themes: Theme[] = [
  /* ---------- O que trabalho ---------- */
  {
    slug: "dependencia-emocional",
    group: "tema",
    label: "Dependência emocional e vínculos",
    summary: "Falhas de vínculo na infância, conflitos que se repetem, dificuldade de estabelecer limites, medo de intimidade ou de abandono, baixa autoestima, insegurança, autocrítica excessiva e marcas de experiências difíceis.",
    seoTitle: "Dependência emocional: terapia online",
    seoDescription: "Psicoterapia online para dependência emocional, medo de abandono e conflitos que se repetem nos vínculos. Maria Anunciata, psicóloga (CRP 06/88169).",
    page: {
      h1a: "Amar não precisa doer",
      h1b: "nem fazer você se perder.",
      intro:
        "A dependência emocional pode aparecer no casamento, na família, entre amigos ou no trabalho. Muitas vezes ela nasce de falhas de vínculo na infância e vem junto com baixa autoestima, insegurança e autocrítica excessiva. A psicoterapia ajuda a fortalecer a autoconfiança e a fazer escolhas com mais autonomia e sentido.",
      recognize: [
        "Você faz de tudo para não perder a pessoa, mesmo quando isso te machuca.",
        "Tem dificuldade de dizer não e de estabelecer limites.",
        "Sente medo de intimidade ou de ser abandonado.",
        "Vive conflitos que se repetem em relações familiares, amorosas, de amizade ou sociais, passando de uma relação difícil para outra parecida.",
        "Sente insegurança, baixa autoestima ou se cobra demais.",
        "Carrega marcas de experiências difíceis que ainda aparecem nas suas relações.",
      ],
      ways: [
        { title: "Entender o padrão", text: "Olhar para a história que se repete e compreender de onde ela vem." },
        { title: "Fortalecer a autoconfiança", text: "Reconhecer o seu valor sem depender da aprovação do outro." },
        { title: "Escolher com liberdade", text: "Construir vínculos em que você pode ser inteiro, sem medo de perder." },
      ],
      approach:
        "Dedico minha pesquisa e minha prática clínica às dinâmicas de dependência afetivo-emocional, sejam conjugais, familiares, sociais ou profissionais. O objetivo é sempre a sua autonomia: confiar em si e realizar escolhas genuínas.",
      faq: [
        { q: "Dependência emocional é amar demais?", a: "Não. Amar é diferente de se anular. Na dependência, a pessoa abre mão de si para manter o vínculo. Na psicoterapia, trabalhamos para que o afeto não custe a sua identidade." },
        { q: "Posso fazer psicoterapia mesmo estando na relação?", a: "Sim. Muitas pessoas começam ainda dentro do relacionamento. O foco é você, e o que fizer sentido a partir daí é decisão sua." },
      ],
    },
  },
  {
    slug: "luto-e-perdas",
    group: "tema",
    label: "Luto e perdas",
    summary: "Não só a morte de alguém, como também o fim de uma relação, o divórcio, mudanças de carreira ou de estado civil e as fases do desenvolvimento da vida.",
    seoTitle: "Luto e perdas: psicóloga online",
    seoDescription: "Acolhimento no luto e nas perdas: morte, fim de relação, divórcio e outras mudanças. Psicoterapia online com Maria Anunciata, psicóloga (CRP 06/88169).",
    page: {
      h1a: "Toda perda merece cuidado,",
      h1b: "não só a de quem morreu.",
      intro:
        "O luto não é só a morte de alguém. Ele também aparece no fim de um relacionamento, no divórcio, numa mudança de carreira ou de estado civil, na passagem de uma fase do desenvolvimento para outra. Ofereço um acolhimento humanizado, no tempo de cada um.",
      recognize: [
        "Uma relação terminou, ou veio um divórcio, e você não consegue virar a página.",
        "Uma mudança de carreira ou de estado civil deixou tudo fora do lugar.",
        "Uma fase da vida acabou e você sente falta de quem era.",
        "A perda aconteceu há dias ou há anos, e ainda dói do mesmo jeito.",
        "Todos esperam que você já esteja bem.",
      ],
      ways: [
        { title: "Acolher o que você sente", text: "Dar lugar à tristeza, à saudade e a tudo o que vier, sem pressa." },
        { title: "Respeitar o seu tempo", text: "Cada luto é único. Não há etapas certas nem prazo para terminar." },
        { title: "Reconstruir significados", text: "Encontrar novos sentidos para a vida depois da perda." },
      ],
      approach:
        "O acolhimento nas perdas é um dos focos do meu trabalho. Tenho certificado em Prevenção do Suicídio e Luto e atuo também com familiares que enfrentam essas situações.",
      faq: [
        { q: "Fim de relacionamento e mudanças também são luto?", a: "Sim. Toda perda importante, seja de uma pessoa, de uma relação, de um trabalho ou de uma fase da vida, pede um processo de elaboração. A psicoterapia ajuda nesse caminho." },
        { q: "É normal sentir que não passa?", a: "Sim. O luto não segue um calendário. A psicoterapia ajuda a conviver com a perda de um jeito que permita viver novamente." },
        { q: "Posso procurar ajuda para uma perda antiga?", a: "Pode. Perdas antigas, que nunca foram elaboradas, também merecem cuidado." },
      ],
    },
  },
  {
    slug: "ansiedade-panico-fobias",
    group: "tema",
    label: "Ansiedade, angústia e pânico",
    summary: "Preocupação constante, angústia, medos e sensação de vazio, em transtornos de ansiedade e na síndrome do pânico. Entender o que está por trás e lidar com mais clareza.",
    seoTitle: "Ansiedade e pânico: terapia online",
    seoDescription: "Psicoterapia online para ansiedade, angústia, síndrome do pânico e fobias, para entender o que está por trás. Maria Anunciata, psicóloga (CRP 06/88169).",
    page: {
      h1a: "Dá para viver",
      h1b: "com a mente mais leve.",
      intro:
        "A ansiedade, a angústia, o pânico e as fobias têm efeitos reais no corpo e na rotina. Na psicoterapia, você entende o que está por trás e aprende a lidar com isso com mais clareza.",
      recognize: [
        "Os pensamentos aceleram e você não consegue parar de antecipar o pior.",
        "Sente angústia ou uma sensação de vazio sem saber explicar.",
        "Evita lugares, pessoas ou situações por medo de passar mal.",
        "Sente o corpo reagir antes de entender o que está acontecendo.",
        "Percebe que a preocupação atrapalha o sono, o trabalho ou as relações.",
      ],
      ways: [
        { title: "Entender os gatilhos", text: "Identificar o que dispara a ansiedade e o que ela tenta proteger." },
        { title: "Compreender as raízes", text: "Olhar para a história e para os conflitos internos que sustentam o sofrimento." },
        { title: "Novos jeitos de lidar", text: "Construir uma relação mais tranquila com o medo e a incerteza." },
      ],
      approach:
        "Acompanho transtornos de ansiedade, pânico e fobias com escuta cuidadosa, respeitando o seu tempo. Como uma paciente já escreveu, aprender a lidar com a ansiedade muda a forma de viver o dia a dia.",
      faq: [
        { q: "A psicoterapia online ajuda na ansiedade?", a: "Sim. Conversar de um lugar seguro, como a sua casa, muitas vezes facilita o início do processo." },
        { q: "Preciso de medicação?", a: "A avaliação de medicação é feita por médico. Se for o caso, posso orientar a procurar esse apoio, e a psicoterapia segue junto." },
      ],
    },
  },
  {
    slug: "depressao-e-estresse",
    group: "tema",
    label: "Tristeza, estresse e depressão",
    summary: "Tristeza persistente, desânimo, estresse, depressão e distúrbios alimentares.",
    seoTitle: "Depressão e estresse: terapia online",
    seoDescription: "Psicoterapia online para tristeza persistente, estresse, depressão e distúrbios alimentares. Com Maria Anunciata, psicóloga (CRP 06/88169).",
    page: {
      h1a: "Você pode ser cuidado",
      h1b: "mesmo quando se acostumou a cuidar.",
      intro:
        "Cansaço, tristeza prolongada, estresse e depressão pedem atenção. A psicoterapia é um espaço para entender o que se passa e recuperar o equilíbrio, aos poucos.",
      recognize: [
        "Falta energia, e coisas simples parecem pesadas.",
        "Uma tristeza persistente não vai embora, e você não sabe explicar por quê.",
        "O estresse do trabalho ou da casa não dá trégua.",
        "A sua relação com a comida ou com o corpo tem causado sofrimento.",
        "Você quer melhorar, mas não sabe por onde começar.",
      ],
      ways: [
        { title: "Entender o que está acontecendo", text: "Dar nome ao que você sente e ao que está por trás disso." },
        { title: "Recuperar o equilíbrio", text: "Reorganizar rotina, limites e cuidados consigo." },
        { title: "Cuidar com apoio", text: "Quando necessário, a psicoterapia caminha junto com o acompanhamento médico." },
      ],
      approach:
        "Acompanho depressão, estresse, transtorno de estresse pós-traumático e distúrbios alimentares com escuta qualificada e atenção ao tempo de cada pessoa. Quando necessário, oriento a buscar também o apoio médico.",
      faq: [
        { q: "A psicoterapia substitui o acompanhamento médico?", a: "Não. Em alguns casos o acompanhamento médico é necessário. A psicoterapia pode caminhar junto, e eu oriento quando isso é recomendado." },
        { q: "E se eu estiver muito mal agora?", a: "Em emergência, ligue 188 (CVV, 24 horas) ou 192 (SAMU). Fale também com alguém de confiança. Você não precisa enfrentar isso sozinho." },
      ],
    },
  },

  /* ---------- Com quem trabalho ---------- */
  {
    slug: "adolescentes",
    group: "publico",
    label: "Adolescentes",
    summary: "Identidade, conflitos com a família, escolhas e busca de autonomia.",
    seoTitle: "Psicóloga para adolescentes online",
    seoDescription: "Psicóloga para adolescentes, online: identidade, conflitos com a família e busca de autonomia, com sigilo. Maria Anunciata (CRP 06/88169).",
    eyebrow: "Psicoterapia · Adolescentes",
    page: {
      h1a: "Crescer é difícil,",
      h1b: "e ninguém precisa fazer isso sozinho.",
      intro:
        "Na adolescência, é natural questionar os pais, a sociedade e a si mesmo. Esse movimento ajuda a construir a identidade, mas pode vir com angústia, conflitos e dúvidas. A psicoterapia oferece um lugar para ser escutado, sem julgamento.",
      recognize: [
        "Seu filho está mais fechado, irritado ou isolado.",
        "As conversas em casa viram briga.",
        "Há pressão por escolhas, desempenho, aparência ou grupo de amigos.",
        "O adolescente quer ser ouvido e ter um espaço só dele.",
      ],
      ways: [
        { title: "Espaço próprio", text: "Um lugar em que o adolescente pode falar com liberdade e sigilo." },
        { title: "Autoafirmação saudável", text: "Fortalecer a identidade e a confiança para fazer escolhas." },
        { title: "Busca de autonomia", text: "Apoiar o adolescente a construir independência e a fazer as próprias escolhas." },
      ],
      approach:
        "Atendo o adolescente diretamente, com sigilo e respeito à sua autonomia. Minha formação em Pedagogia e a experiência de mais de 20 anos me ajudam a compreender essa fase.",
      faq: [
        { q: "O que os pais ficam sabendo das sessões?", a: "O sigilo vale para o adolescente. Combinamos com ele e com a família o que pode ser compartilhado, sempre com cuidado." },
        { q: "Você atende crianças?", a: "Não. Atendo adolescentes, adultos, casais e pessoas na terceira idade." },
      ],
    },
  },
  {
    slug: "terapia-de-casal",
    group: "publico",
    label: "Terapia de casal",
    summary: "Orientação para casais e famílias, com aprimoramento no Instituto Sedes. Dialogar de novo e construir acordos.",
    seoTitle: "Terapia de casal online",
    seoDescription: "Terapia de casal online para dialogar de novo e construir acordos, com aprimoramento no Instituto Sedes. Maria Anunciata, psicóloga (CRP 06/88169).",
    eyebrow: "Psicoterapia · Casais",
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
    slug: "terceira-idade",
    group: "publico",
    label: "Terceira idade",
    summary: "Escuta para quem está envelhecendo e para as famílias. Saúde emocional, convívio e sentido.",
    seoTitle: "Psicóloga para a terceira idade online",
    seoDescription: "Psicóloga para a terceira idade, online: saúde emocional, convívio e sentido, com apoio às famílias. Maria Anunciata (CRP 06/88169).",
    eyebrow: "Psicoterapia · Terceira idade",
    page: {
      h1a: "Cada fase da vida",
      h1b: "tem as suas vantagens.",
      intro:
        "Aposentadoria, perdas, mudanças no corpo e na rotina fazem parte da terceira idade. A psicoterapia ajuda a cuidar da saúde emocional, manter os interesses e enxergar essa fase com mais leveza.",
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
        { q: "Meu pai ou minha mãe não quer fazer psicoterapia. O que fazer?", a: "Podemos começar com uma conversa com a família, para entender como se aproximar sem forçar. O desejo da pessoa é respeitado." },
        { q: "A psicoterapia online é difícil para idosos?", a: "Costuma ser simples. Com um celular ou computador e um pouco de apoio no início, a maioria se adapta bem." },
      ],
    },
  },
  {
    slug: "brasileiros-no-exterior",
    group: "publico",
    label: "Brasileiros no exterior",
    summary: "Atendimento online em português para quem vive fora do Brasil: adaptação, saudade e escolhas em outro país.",
    seoTitle: "Psicóloga para brasileiros no exterior",
    seoDescription: "Psicóloga online, em português, para brasileiros no exterior: adaptação, saudade e escolhas em outro país. Maria Anunciata (CRP 06/88169).",
    eyebrow: "Psicoterapia · Brasileiros no exterior",
    waMsg: "sou brasileiro(a) e moro fora do Brasil. Gostaria de saber como funciona o atendimento.",
    page: {
      h1a: "Longe de casa,",
      h1b: "você não precisa ficar sem escuta.",
      intro:
        "Viver em outro país pode trazer liberdade, mas também saudade, solidão e dúvidas sobre quem somos. A psicoterapia online, em português, é um espaço para elaborar essa experiência, de onde você estiver.",
      recognize: [
        "Sente saudade da família, da língua e dos costumes.",
        "A adaptação a outro país, cultura ou trabalho pesa mais do que o esperado.",
        "Falta um lugar para falar de si na sua própria língua.",
        "Tem dúvidas sobre voltar, ficar ou recomeçar.",
      ],
      ways: [
        { title: "Escuta em português", text: "Um espaço para dizer o que sente com as palavras que são suas." },
        { title: "Elaborar a mudança", text: "Dar lugar às perdas e às conquistas de viver em outro país." },
        { title: "Decidir com calma", text: "Pensar os próximos passos sem pressa e sem julgamento." },
      ],
      approach:
        "Atendo brasileiros que vivem no exterior por videochamada, com a mesma escuta e o mesmo sigilo. Os horários vão das 15h às 21h de Brasília e são combinados pelo WhatsApp.",
      zones: {
        title: "Horários que *combinam com o seu fuso.*",
        intro: "Atendo das 15h às 21h, no horário de Brasília. Veja como isso fica onde você mora:",
        items: [
          {
            place: "Costa Leste dos EUA",
            cities: "Orlando, Miami, Nova York, Boston",
            diff: "1 a 2 horas atrás de Brasília",
            hours: "Das 13h às 19h no inverno e das 14h às 20h no verão. Cabem bem no fim da tarde e no começo da noite.",
          },
          {
            place: "Portugal e Reino Unido",
            cities: "Lisboa, Porto, Londres",
            diff: "3 a 4 horas à frente de Brasília",
            hours: "As 15h de Brasília são 18h no inverno e 19h no verão. Os primeiros horários da tarde são os que mais combinam.",
          },
        ],
        note: "Mora em outro país ou fuso? Me chame no WhatsApp e vemos juntos o melhor horário.",
      },
      faq: [
        { q: "Você atende quem mora fora do Brasil?", a: "Sim. O atendimento é por videochamada, então é possível de onde você estiver. Combinamos os horários pelo WhatsApp." },
        { q: "Os horários funcionam para quem está nos EUA ou na Europa?", a: "Na Costa Leste dos EUA (como Orlando, Miami, Nova York e Boston), o relógio fica 1 ou 2 horas atrás de Brasília, e as sessões caem entre a tarde e o começo da noite. Em Portugal e no Reino Unido (como Lisboa, Porto e Londres), fica 3 ou 4 horas à frente, e o começo da minha faixa coincide com o fim do expediente." },
        { q: "O atendimento é em português?", a: "Sim. A psicoterapia acontece em português." },
      ],
    },
  },
  {
    slug: "supervisao-clinica",
    group: "publico",
    label: "Supervisão clínica",
    summary: "Para estudantes de Psicologia e recém-formados: suporte teórico e técnico na abordagem psicodinâmica.",
    seoTitle: "Supervisão clínica psicodinâmica",
    seoDescription: "Supervisão clínica psicodinâmica para estudantes de Psicologia e recém-formados, com Maria Anunciata, psicóloga (CRP 06/88169).",
    eyebrow: "Supervisão clínica",
    waMsg: "gostaria de saber mais sobre a supervisão clínica.",
    page: {
      h1a: "Os primeiros atendimentos",
      h1b: "ficam mais seguros acompanhados.",
      intro:
        "A supervisão clínica oferece suporte teórico e técnico na abordagem psicodinâmica para estudantes de Psicologia e profissionais recém-formados que buscam segurança e aprofundamento nos primeiros atendimentos.",
      recognize: [
        "Você começou a atender e sente insegurança com os casos.",
        "Quer entender melhor o que acontece na sessão e como conduzi-la.",
        "Busca aprofundar a teoria psicodinâmica na prática.",
        "Precisa de um espaço para pensar o caso com ética e cuidado.",
      ],
      ways: [
        { title: "Pensar o caso", text: "Olhar para o que a pessoa traz e para o que a sessão mobiliza em você." },
        { title: "Aprofundar a teoria", text: "Relacionar os conceitos psicodinâmicos com a prática do consultório." },
        { title: "Ganhar segurança", text: "Construir confiança para conduzir os atendimentos com ética." },
      ],
      approach:
        "Sou psicóloga e supervisora na área clínica, com mais de 20 anos de experiência. A supervisão é voltada para estudantes de Psicologia e profissionais recém-formados.",
      faq: [
        { q: "Quem pode participar?", a: "Estudantes de Psicologia e profissionais recém-formados que atendem ou vão começar a atender." },
        { q: "Como funcionam formato e valores?", a: "Conversamos pelo WhatsApp para combinar o formato, os horários e os valores." },
      ],
    },
  },
];

export const temas = themes.filter((t) => t.group === "tema");
export const publicos = themes.filter((t) => t.group === "publico");

export const themeBySlug = (slug?: string) => themes.find((t) => t.slug === slug);

// Todo o conteúdo editável do site fica aqui. Itens marcados com TODO precisam ser confirmados com a Maria Anunciata.

export const clinic = {
  name: "Maria Anunciata Caporrino",
  firstName: "Maria Anunciata",
  fullName: "Maria Anunciata Caporrino Ribeiro de Barros",
  role: "Psicóloga",
  roleLong: "Psicóloga, Pedagoga e Supervisora clínica",
  registry: "CRP 06/88169", // Doctoralia mostra "CRP SP 88169" (São Paulo = 6ª região). TODO confirmar
  registryLink: "https://cadastro.cfp.org.br/",
  city: "São Paulo",
  uf: "SP",
  years: 20, // "mais de 20 anos de experiência" (Doctoralia)

  // TODO: número do WhatsApp dela (DDD + número, só dígitos, ex.: 11999998888). Vazio = abre o WhatsApp para escolher o contato.
  whatsapp: "",
  // TODO: e-mail (opcional)
  email: "",
  // TODO: domínio definitivo (ex.: https://www.marianunciata.com.br). Vazio = sem canonical.
  siteUrl: "",
  doctoralia: "https://www.doctoralia.com.br/maria-anunciata-caporrino-ribeiro-de-barros/psicologo/sao-paulo",

  rating: { value: "5,0", count: 7, label: "avaliações verificadas no Doctoralia" },
  photo: "/img/maria-doctoralia.jpg", // TODO: foto melhor (a do Doctoralia tem só 320 px)
  photoAlt: "Maria Anunciata Caporrino, psicóloga, sorrindo em uma sala iluminada",
};

export const WA_MESSAGES = {
  header: "gostaria de agendar uma conversa.",
  geral: "gostaria de agendar um horário para terapia.",
  online: "gostaria de saber como funciona a terapia online.",
  duvida: "tenho uma dúvida antes de agendar:",
  espelho: "me reconheci em algumas daquelas frases e gostaria de conversar.",
  sobre: "gostaria de agendar minha primeira sessão.",
  processo: "gostaria de dar o primeiro passo e agendar uma conversa.",
};

export function waLink(text: string): string {
  const base = clinic.whatsapp ? `https://wa.me/55${clinic.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
export function waText(key: keyof typeof WA_MESSAGES | string): string {
  const tail = (WA_MESSAGES as Record<string, string>)[key] ?? key;
  return `Olá, ${clinic.firstName}! Vim pelo site e ${tail}`;
}

export const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Como posso ajudar", href: "#como-ajudo", dropdown: true },
  { label: "Atendimento", href: "#atendimento" },
  { label: "Como funciona", href: "#processo", xlOnly: true },
  { label: "Dúvidas", href: "#duvidas" },
];

export const hero = {
  eyebrow: ["Psicoterapia", "Casais e famílias", "Autonomia"],
  title: "Equilíbrio emocional começa por *se conhecer melhor.*",
  subtitle:
    "Psicoterapia online para adolescentes, adultos, casais e pessoas na terceira idade, com escuta cuidadosa, ética e mais de 20 anos de experiência.",
  cue: "Um espaço para florescer, no seu tempo",
};

export const mirror = {
  title: "Talvez você se reconheça *em algumas destas frases.*",
  lines: [
    "Você espera que alguém mude para, só então, se sentir bem.",
    "Uma relação terminou e parece que o chão saiu do lugar.",
    "Você diz sim quando queria dizer não, para não decepcionar ninguém.",
    "A ansiedade decide por você mais do que gostaria.",
    "Você está atravessando uma perda e não sabe como seguir.",
    "Em casa, com o parceiro ou com os filhos, falta um jeito novo de conversar.",
  ],
  closing: "Se alguma frase fez sentido, vale conversar. Dar o primeiro passo pode ser simples.",
  cta: "Quero conversar sobre isso",
};

export const manifesto = {
  sentence:
    "Terapia é o caminho para o equilíbrio emocional: se conhecer melhor, ganhar autonomia e fazer escolhas com liberdade.",
  quote: "Como uma flor, cada pessoa floresce no seu tempo, quando encontra o cuidado certo.",
  values: ["Escuta", "Ética", "Autonomia", "Equilíbrio"],
};

export const about = {
  title: "Prazer, *eu sou a Maria Anunciata.*",
  quoteLead: "Um espaço seguro, ético e de escuta qualificada.",
  quoteRest: "Para você conhecer a si mesmo e ganhar autonomia nas suas escolhas.",
  paragraphs: [
    "Sou psicóloga, pedagoga e supervisora na área clínica. São mais de 20 anos acompanhando a saúde mental e emocional de adolescentes, adultos, casais e pessoas na terceira idade.",
    "Fiz aprimoramento no Instituto Sedes Sapientiae, com foco em Terapia de Casal e Orientação Familiar. Atualmente dedico minha pesquisa e minha prática clínica a dois pilares: a dependência emocional e o acolhimento no luto.",
    "Trabalhei muitos anos na educação, e isso me ensinou a olhar para a família inteira, não só para quem chega. Na terapia, o objetivo é sempre o mesmo: mais equilíbrio, autoconhecimento e autonomia.",
  ],
  facts: [
    { label: "Formação", value: "Psicologia e Pedagogia" },
    { label: "Aprimoramento", value: "Instituto Sedes: Terapia de Casal e Orientação Familiar" },
    { label: "Foco atual", value: "Dependência emocional e luto" },
    { label: "Certificado", value: "Prevenção do suicídio e luto" },
  ],
  cta: "Agendar minha primeira sessão",
};

export const process = {
  title: "Começar pode ser *mais simples do que parece.*",
  text: "Você não precisa chegar com tudo organizado. Basta uma mensagem, e a conversa começa no seu ritmo.",
  steps: [
    { title: "Uma mensagem", text: "Você chama no WhatsApp e combinamos o dia, o horário e se a terapia é para você, para o casal ou para um familiar." },
    { title: "A primeira sessão", text: "Sem pressa e sem julgamentos. Nos conhecemos, você conta o que está vivendo e vê se faz sentido seguir comigo." },
    { title: "Um caminho sob medida", text: "Cada pessoa, cada casal e cada família tem um ritmo. O processo é combinado com você, passo a passo." },
    { title: "Sessões regulares", text: "Por videochamada, em horário combinado, com a frequência que fizer sentido para o seu momento." },
  ],
  cta: "Dar o primeiro passo",
  note: "Você decide, a cada passo, se e como quer seguir.",
};

export const service = {
  title: "Terapia online, *onde você estiver.*",
  text: "Atendo por videochamada, com a mesma escuta e o mesmo cuidado de um consultório. É prático para quem tem uma rotina corrida e confortável para quem prefere conversar de casa.",
  list: [
    "Videochamada em plataforma segura, com sigilo garantido",
    "Basta um lugar reservado e fones de ouvido",
    "Atendimento para São Paulo e todo o Brasil, conforme as normas do Conselho Federal de Psicologia",
  ],
  audienceTitle: "Para quem é a terapia",
  audience: [
    { title: "Adolescentes", text: "Um espaço para falar de identidade, família e escolhas, sem ser julgado." },
    { title: "Adultos", text: "Para atravessar mudanças, relações e decisões com mais clareza." },
    { title: "Casais", text: "Para reencontrar o diálogo e construir acordos que funcionem para os dois." },
    { title: "Terceira idade", text: "Cuidado com a saúde emocional e com o sentido desta fase da vida." },
  ],
  cta: "Saber sobre a terapia online",
};

// Opiniões copiadas do Doctoralia (texto original), com só as iniciais.
export const reviews = [
  { initials: "R.", text: "Excelente profissional, super acolhedora, me ajudou muito a enfrentar um período bastante difícil!" },
  { initials: "K.", text: "Ótima profissional.. me ajudou a passar pela tempestade que é uma separação a uns 10 anos. Fazer terapia não é fácil, mas ela me deu as ferramentas necessárias para superar esta fase tão dolorosa. Hoje estou muito bem, com a cabeça centrada." },
  { initials: "A. R.", text: "A Anunciata é minha terapeuta há mais de 10 anos. Durante esse período, consegui perceber a minha evolução nas terapias e na vida. Excelente profissional, atenciosa, gentil em suas palavras e atitudes. É alguém em quem se pode confiar!" },
  { initials: "M. F.", text: "Fui atendido de uma maneira muito acolhedora, me auxiliou demais na questão da minha ansiedade e aprendi a lidar com a ansiedade." },
  { initials: "F.", text: "A profissional sempre me atendeu muito bem. Muito atenciosa, explicava e orientava muito bem nas terapias. O consultório era muito bem organizado." },
  { initials: "F. A. B.", text: "Ela muito profissional e sensata, porém ao mesmo tempo ela tem uma preocupação especial com o paciente, ela manda mensagem e oferece ajudar sempre que alguém precisa, graças a ela consegue superar muitas travas que eu tinha a anos, na minha experiência, é uma das melhores da profissão." },
  { initials: "E. Z.", text: "Uma excelente profissional! Desde o início, me senti acolhida. Maria Anunciata conduz as sessões, com atenção, empatia, respeito e profissionalismo. É uma profissional que me ajuda a compreender melhor minhas questões e a lidar com elas de uma maneira mais tranquila. Gratidão por todo o apoio e pela transformação que tenho tido. Super recomendo." },
];
export const reviewsNote =
  "Trechos de opiniões verificadas no Doctoralia. Para preservar o sigilo, mostro apenas as iniciais.";

export const faq = [
  { q: "Como é a primeira sessão?", a: "É uma conversa sem pressa. Você conta o que está vivendo, eu escuto e explico como posso ajudar. Ao final, você decide se quer seguir comigo." },
  { q: "Qual a duração e a frequência das sessões?", a: "As sessões costumam ser semanais, em horário combinado. A frequência pode ser ajustada conforme o seu momento." },
  { q: "A terapia online funciona de verdade?", a: "Sim. Com um lugar reservado, boa conexão e fones de ouvido, a escuta e o vínculo acontecem como no consultório. Muitas pessoas preferem pela praticidade." },
  { q: "Meus assuntos ficam em sigilo?", a: "Sim. O sigilo é um princípio do Código de Ética do Psicólogo e vale para todas as sessões e para qualquer idade." },
  { q: "Quanto custa e como pago?", a: "Os valores são informados pelo WhatsApp, de forma reservada. Emito recibo para você pedir reembolso ao seu plano de saúde, se ele permitir." },
  { q: "Você atende adolescentes, casais e idosos?", a: "Sim. Atendo adolescentes, adultos, casais e pessoas na terceira idade. No trabalho com adolescentes, também oriento a família." },
  { q: "Preciso estar em crise para começar?", a: "Não. Muita gente começa por querer se conhecer melhor, melhorar uma relação ou fazer escolhas com mais segurança." },
  { q: "Quanto tempo dura o processo?", a: "Não existe prazo único. Cada pessoa tem o seu ritmo, e combinamos juntos o caminho, revisitando-o ao longo do processo." },
];

export const contact = {
  title: "Dar o primeiro passo *pode ser só uma mensagem.*",
  text: "Conte em poucas palavras o que você procura. Eu respondo pelo WhatsApp, com calma e discrição.",
  buttonLabel: "Enviar uma mensagem",
  hoursLine: "Atendimento online · horários combinados pelo WhatsApp", // TODO horários
};

export const footer = {
  tagline: "Mais equilíbrio. *Mais autonomia. Mais você.*",
  emergency: "Em situação de emergência, ligue 188 (CVV) ou 192 (SAMU).",
};

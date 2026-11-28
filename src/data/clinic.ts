// Todo o conteúdo editável do site fica aqui. Itens marcados com TODO precisam ser confirmados com a Maria Anunciata.

export const clinic = {
  name: "Maria Anunciata Caporrino",
  firstName: "Maria Anunciata",
  fullName: "Maria Anunciata Caporrino Ribeiro de Barros",
  role: "Psicóloga",
  registry: "CRP 06/88169", // Doctoralia mostra "CRP SP 88169" (São Paulo = 6ª região). TODO confirmar
  registryLink: "https://cadastro.cfp.org.br/",
  city: "São Paulo",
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
  { label: "Como posso ajudar", href: "#como-ajudo" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const hero = {
  eyebrow: "Psicoterapia online · São Paulo",
  title: "Equilíbrio emocional começa por *se conhecer melhor.*",
  subtitle:
    "Psicoterapia para adolescentes, adultos, casais e pessoas na terceira idade, com escuta cuidadosa, ética e mais de 20 anos de experiência.",
};

export const about = {
  title: "Prazer, *eu sou a Maria Anunciata.*",
  paragraphs: [
    "Sou psicóloga, pedagoga e supervisora na área clínica. São mais de 20 anos acompanhando a saúde mental e emocional de adolescentes, adultos, casais e pessoas na terceira idade.",
    "Fiz aprimoramento no Instituto Sedes Sapientiae, com foco em Terapia de Casal e Orientação Familiar. Hoje dedico minha prática clínica à dependência emocional e ao acolhimento no luto.",
    "Trabalhei muitos anos na educação, e isso me ensinou a olhar para a família inteira, não só para quem chega. Na terapia, o objetivo é sempre o mesmo: mais equilíbrio, autoconhecimento e autonomia.",
  ],
  facts: [
    { label: "Formação", value: "Psicologia e Pedagogia" },
    { label: "Aprimoramento", value: "Instituto Sedes: Terapia de Casal e Orientação Familiar" },
    { label: "Foco atual", value: "Dependência emocional e luto" },
    { label: "Certificado", value: "Prevenção do suicídio e luto" },
  ],
};

export const how = {
  title: "Terapia online, *onde você estiver.*",
  text: "Atendo por videochamada, com a mesma escuta e o mesmo cuidado de um consultório. Basta um lugar reservado e fones de ouvido. O sigilo é o mesmo, e o atendimento vale para São Paulo e todo o Brasil.",
  audience: "Adolescentes, adultos, casais e pessoas na terceira idade.",
  steps: [
    { title: "Uma mensagem", text: "Você chama no WhatsApp e combinamos o dia e o horário." },
    { title: "A primeira conversa", text: "Sem pressa e sem julgamentos. Você conta o que está vivendo e vê se faz sentido seguir comigo." },
    { title: "Sessões regulares", text: "Por videochamada, em horário combinado, no ritmo que fizer sentido para o seu momento." },
  ],
  note: "Você decide, a cada passo, se e como quer seguir.",
};

// Opiniões copiadas do Doctoralia (texto original), com só as iniciais.
export const reviews = [
  { initials: "A. R.", text: "A Anunciata é minha terapeuta há mais de 10 anos. Durante esse período, consegui perceber a minha evolução nas terapias e na vida. Excelente profissional, atenciosa, gentil em suas palavras e atitudes. É alguém em quem se pode confiar!" },
  { initials: "E. Z.", text: "Uma excelente profissional! Desde o início, me senti acolhida. Maria Anunciata conduz as sessões, com atenção, empatia, respeito e profissionalismo. É uma profissional que me ajuda a compreender melhor minhas questões e a lidar com elas de uma maneira mais tranquila." },
  { initials: "R.", text: "Excelente profissional, super acolhedora, me ajudou muito a enfrentar um período bastante difícil!" },
];
export const reviewsNote = "Trechos de opiniões verificadas no Doctoralia. Para preservar o sigilo, mostro apenas as iniciais.";

export const faq = [
  { q: "Como é a primeira sessão?", a: "É uma conversa sem pressa. Você conta o que está vivendo, eu escuto e explico como posso ajudar. Ao final, você decide se quer seguir comigo." },
  { q: "A terapia online funciona de verdade?", a: "Sim. Com um lugar reservado, boa conexão e fones de ouvido, a escuta e o vínculo acontecem como no consultório. Muitas pessoas preferem pela praticidade." },
  { q: "Meus assuntos ficam em sigilo?", a: "Sim. O sigilo é um princípio do Código de Ética do Psicólogo e vale para todas as sessões e para qualquer idade." },
  { q: "Quanto custa e como pago?", a: "Os valores são informados pelo WhatsApp, de forma reservada. Emito recibo para você pedir reembolso ao seu plano de saúde, se ele permitir." },
  { q: "Você atende adolescentes, casais e idosos?", a: "Sim. Atendo adolescentes, adultos, casais e pessoas na terceira idade. No trabalho com adolescentes, também oriento a família. Não atendo crianças." },
  { q: "Preciso estar em crise para começar?", a: "Não. Muita gente começa por querer se conhecer melhor, melhorar uma relação ou fazer escolhas com mais segurança." },
];

export const contact = {
  title: "Dar o primeiro passo *pode ser só uma mensagem.*",
  text: "Conte em poucas palavras o que você procura. Respondo pelo WhatsApp, com calma e discrição.",
  hoursLine: "Atendimento online · horários combinados pelo WhatsApp", // TODO horários
};

export const footer = {
  emergency: "Em situação de emergência, ligue 188 (CVV) ou 192 (SAMU).",
};

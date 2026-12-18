// Todo o conteúdo editável do site fica aqui. Itens marcados com TODO precisam ser confirmados com a Maria Anunciata.

export const clinic = {
  name: "Maria Anunciata Caporrino",
  firstName: "Maria Anunciata",
  fullName: "Maria Anunciata Caporrino Ribeiro de Barros",
  role: "Psicóloga",
  registry: "CRP 06/88169", // confirmado no Cadastro do CFP e no cartão dela (28/11/2026)
  registryLink: "https://cadastro.cfp.org.br/",
  city: "São Paulo",
  years: 20, // "mais de 20 anos de experiência" (Doctoralia)

  // WhatsApp dela (DDD + número, só dígitos), confirmado na reunião de 28/11/2026.
  whatsapp: "11967154499",
  // TODO: e-mail (opcional)
  email: "",
  // Domínio principal (versão preferida, com www). Sem barra no final.
  siteUrl: "https://www.mariaanunciatapsi.com.br",
  doctoralia: "https://www.doctoralia.com.br/maria-anunciata-caporrino-ribeiro-de-barros/psicologo/sao-paulo",

  rating: { value: "5,0", count: 7, label: "avaliações verificadas no Doctoralia" },
  photo: "/img/maria-doctoralia.jpg", // TODO: foto melhor (a do Doctoralia tem só 320 px)
  photoAlt: "Maria Anunciata Caporrino, psicóloga, sorrindo em uma sala iluminada",
};

export const WA_MESSAGES = {
  header: "gostaria de agendar uma conversa.",
  geral: "gostaria de agendar um horário para psicoterapia.",
  online: "gostaria de saber como funciona a psicoterapia online.",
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
  { label: "Abordagem", href: "#abordagem" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "No exterior", href: "/terapia/brasileiros-no-exterior" },
];

export const hero = {
  eyebrow: "Psicoterapia psicodinâmica · Supervisão clínica",
  title: "Equilíbrio emocional começa por *se conhecer melhor.*",
  subtitle:
    "Um espaço seguro de escuta acolhedora para compreender como as suas emoções, a sua história de vida e os processos inconscientes influenciam as suas escolhas e os seus relacionamentos hoje. Atendimento online, no Brasil e no exterior.",
};

export const about = {
  title: "Prazer, *sou Maria Anunciata.*",
  paragraphs: [
    "Sou psicóloga, pedagoga, psicopedagoga e supervisora na área clínica. São mais de 20 anos acompanhando a saúde mental e emocional de adolescentes, adultos, casais, pessoas na terceira idade e brasileiros que vivem no exterior.",
    "Fiz aprimoramento no Instituto Sedes Sapientiae, com foco em Terapia de Casal e Orientação Familiar. Hoje dedico minha prática clínica à dependência emocional e ao acolhimento nas perdas (luto, divórcio, mudança de país, síndrome do ninho vazio).",
    "Trabalhei muitos anos na educação, e isso me propicia ter um olhar para o indivíduo e o seu ambiente familiar, profissional e social.",
  ],
  facts: [
    { label: "Formação", value: "Psicologia e Pedagogia" },
    { label: "Aprimoramento", value: "Instituto Sedes: Terapia de Casal e Orientação Familiar" },
    { label: "Foco atual", value: "Dependência emocional e perdas" },
    { label: "Certificado", value: "Prevenção do suicídio e luto" },
  ],
};

export const approach = {
  title: "Psicoterapia *psicodinâmica.*",
  paragraphs: [
    "É um espaço seguro e confidencial de escuta, reflexão e autoconhecimento. Derivada da psicanálise, busca compreender como as experiências passadas, as emoções e os processos inconscientes influenciam o jeito como pensamos, sentimos e nos relacionamos hoje.",
    "Muitas vezes repetimos os mesmos padrões nas relações, no trabalho ou diante das frustrações, sem saber o porquê. O trabalho ajuda a iluminar essas raízes emocionais, para que você faça escolhas mais livres e conscientes.",
  ],
  practices: [
    { title: "Escuta sem julgamentos", text: "Você fala com liberdade sobre angústias, sonhos, memórias e sentimentos, no seu próprio tempo." },
    { title: "Compreensão de padrões", text: "Juntos, identificamos conflitos internos e defesas emocionais que podem gerar sofrimento ou bloqueios hoje." },
    { title: "Ressignificação", text: "Ao entender a origem das emoções, é possível elaborar experiências difíceis e criar novas formas de lidar consigo e com o mundo." },
  ],
  goal: "Na psicoterapia, o objetivo é contribuir para que a pessoa alcance autoconhecimento, autonomia, estabilidade emocional e faça escolhas que tragam sentido em sua caminhada.",
  momentsTitle: "Momentos da vida em que costuma ser indicada",
  moments: ["Início ou término de relacionamentos", "Mudanças nas fases do desenvolvimento", "Mudanças de carreira", "Mudanças de estado civil"],
};

export const how = {
  title: "Psicoterapia online, *onde você estiver.*",
  text: "Atendo por videochamada, com escuta cuidadosa e sigilo. Basta um lugar reservado e fones de ouvido.",
  audience: "Para adolescentes, adultos, casais e pessoas na terceira idade, no Brasil e no exterior. Atendo das 15h às 21h (horário de Brasília), o que combina com a Costa Leste dos EUA, Portugal e Reino Unido.",
  steps: [
    { title: "Uma mensagem", text: "Você chama no WhatsApp e combinamos o dia e o horário." },
    { title: "Primeira entrevista gratuita", text: "Uma conversa de 30 minutos, com acolhimento, sem pressa e sem julgamentos. Você conta o que está vivendo, tira dúvidas e vê se faz sentido seguir comigo." },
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
  { q: "Como é a primeira entrevista?", a: "É uma conversa gratuita de 30 minutos, sem pressa, para você tirar dúvidas e me conhecer. Você conta o que está vivendo, eu escuto e explico como posso ajudar. Ao final, você decide se quer seguir comigo." },
  { q: "A psicoterapia online funciona de verdade?", a: "Sim. Com um lugar reservado, boa conexão e fones de ouvido, a escuta e o vínculo se constroem pela tela. Muitas pessoas preferem pela praticidade." },
  { q: "Meus assuntos ficam em sigilo?", a: "Sim. O sigilo é um princípio do Código de Ética do Psicólogo e vale para todas as sessões e para qualquer idade." },
  { q: "Como agendo e quanto custa?", a: "O agendamento é feito pelo WhatsApp. A primeira entrevista, de 30 minutos, é gratuita. Os valores das sessões eu informo por lá, de forma reservada. Emito recibo digital pelo gov.br (Receita Saúde) e relatório para você pedir reembolso ao seu plano de saúde, conforme as regras do plano." },
  { q: "Em quais horários você atende, no Brasil e no exterior?", a: "Das 15h às 21h, no horário de Brasília. Na Costa Leste dos EUA (Orlando, Miami, Nova York, Boston) o relógio fica 1 ou 2 horas atrás, então as sessões caem entre a tarde e o começo da noite. Em Portugal e no Reino Unido (Lisboa, Porto, Londres) fica 3 ou 4 horas à frente, e o começo dessa faixa coincide com o fim do expediente." },
  { q: "Quem você atende?", a: "Adolescentes, adultos, casais, pessoas na terceira idade e brasileiros que moram no exterior. Também faço supervisão clínica para estudantes e recém-formados em Psicologia. Não atendo crianças." },
  { q: "Preciso estar em crise para começar?", a: "Não. Muita gente começa por querer se conhecer melhor, melhorar uma relação ou fazer escolhas com mais segurança." },
];

export const contact = {
  title: "Dar o primeiro passo *pode ser só uma mensagem.*",
  text: "Conte em poucas palavras o que você procura. Respondo pelo WhatsApp, com calma e discrição. A primeira entrevista é gratuita e dura 30 minutos.",
  hoursLine: "Atendimento online · das 15h às 21h (horário de Brasília)",
};

export const footer = {
  emergency: "Em situação de emergência, ligue 188 (CVV) ou 192 (SAMU).",
};

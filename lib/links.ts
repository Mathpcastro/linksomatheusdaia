export type LinkItem = {
  name: string;
  description: string;
  href: string;
  logo: "comunidade" | "carrossell" | "videosell" | "operacao" | "ilimita" | "whatsapp" | "youtube";
  category: string;
};

export const links: LinkItem[] = [
  {
    name: "Grupo gratuito de networking",
    description: "Entre no grupo gratuito para trocar ideias e conhecer outras pessoas da área.",
    href: "https://chat.whatsapp.com/Ias5qZF4WjA44yB8qYjxnH",
    logo: "comunidade",
    category: "COMUNIDADE",
  },
  {
    name: "Carrossell - Sua primeira venda do seu SaaS",
    description: "Transforme conteúdo em audiência e vendas.",
    href: "https://carrosseisquevendem.com.br/app/?utm_source=instagram&utm_medium=organic&utm_campaign=carrossell&utm_content=link-na-bio",
    logo: "carrossell",
    category: "APP + MÉTODO",
  },
  {
    name: "Videosell - Reels que vendem seu SaaS",
    description: "Avatares de IA para apresentar e vender seu produto.",
    href: "https://carrosseisquevendem.com.br/videosell?utm_source=instagram&utm_medium=organic&utm_campaign=videosell&utm_content=link-na-bio",
    logo: "videosell",
    category: "VÍDEOS COM IA",
  },
  {
    name: "Operação 6 em 1 - Grok Bot e OpenBot",
    description: "Uma equipe de marketing inteira em 6 bots prontos.",
    href: "https://carrosseisquevendem.com.br/grokbot?utm_source=instagram&utm_medium=organic&utm_campaign=operacao-6-em-1&utm_content=link-na-bio",
    logo: "operacao",
    category: "EQUIPE DE BOTS",
  },
  {
    name: "Ilimita - IA sem censura",
    description: "Copies, páginas e código que outras IAs se recusam a fazer.",
    href: "https://ilimita.pro/?utm_source=instagram&utm_medium=organic&utm_campaign=ilimita&utm_content=link-na-bio",
    logo: "ilimita",
    category: "IA SEM CENSURA",
  },
  {
    name: "Contato para projetos personalizados",
    description: "Fale comigo pelo WhatsApp.",
    href: "https://wa.me/5541992636749",
    logo: "whatsapp",
    category: "CONTATO",
  },
  {
    name: "YouTube",
    description: "Conteúdo gratuito sobre IA.",
    href: "https://youtube.com/@omatheusdaia",
    logo: "youtube",
    category: "CONTEÚDO",
  },
];

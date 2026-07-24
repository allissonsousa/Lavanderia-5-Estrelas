import {
  type LucideIcon,
  Lightbulb,
  Leaf,
  Zap,
  AlertTriangle,
  Sparkles,
  ClipboardList,
  Shirt,
  WashingMachine,
  Droplets,
  Crown,
} from "lucide-react";

export type PostCategory = "dicas" | "cuidados" | "novidades" | "sustentabilidade";

export const CATEGORY_LABELS: Record<PostCategory, string> = {
  dicas: "Dicas",
  cuidados: "Cuidados",
  novidades: "Novidades",
  sustentabilidade: "Sustentabilidade",
};

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; id: string; text: string }
  | { type: "callout"; icon: LucideIcon; title: string; text: string }
  | { type: "tipNumber"; number: number; title: string; text: string }
  | { type: "blockquote"; text: string; cite: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "cta"; icon: LucideIcon; title: string; text: string; href: string; label: string };

export type TocSection = { id: string; label: string };

export type Post = {
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  dateLabel: string;
  readTime: string;
  author: { name: string; role: string; initials: string };
  heroImage: string;
  tags: string[];
  toc: TocSection[];
  content: ContentBlock[];
};

export const POSTS: Post[] = [
  {
    slug: "segredos-post",
    title: "10 segredos para conservar suas roupas favoritas por muito mais tempo",
    subtitle:
      "A maioria das pessoas não sabe que é a lavagem incorreta — e não o uso — o principal vilão da vida útil das roupas. Aprenda como mudar isso hoje.",
    excerpt:
      "Você sabia que a maioria das roupas perde qualidade não no uso, mas na lavagem? Descubra os erros mais comuns e como evitá-los com técnicas simples e acessíveis.",
    category: "dicas",
    date: "2026-01-15",
    dateLabel: "15 jan 2026",
    readTime: "6 min",
    author: { name: "Ana Silva", role: "Co-fundadora & Especialista em Qualidade", initials: "AS" },
    heroImage:
      "https://images.unsplash.com/photo-1603251578711-3290ca1a0187?q=80&w=1400&auto=format&fit=crop",
    tags: ["cuidados com roupas", "lavagem", "dicas", "tecidos", "conservação", "sustentabilidade"],
    toc: [
      { id: "sec1", label: "Os 10 segredos revelados" },
      { id: "sec2", label: "Resumo por tipo de tecido" },
      { id: "sec3", label: "Quando usar lavanderia profissional" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: 'Você já comprou uma camisa linda, usou algumas vezes e percebeu que ela estava desbotada, encolhida ou com aquele aspecto de "velha" antes do tempo? **A culpa quase nunca é do uso.** Na maioria dos casos, o problema acontece na hora da lavagem.',
      },
      {
        type: "paragraph",
        text: "Depois de mais de 10 anos cuidando de roupas de milhares de clientes na Lavanderia 5 Estrelas, identificamos os erros mais comuns — e os segredos que fazem toda a diferença. Confira o nosso guia completo.",
      },
      {
        type: "callout",
        icon: Lightbulb,
        title: "Antes de começar",
        text: "Esses segredos funcionam tanto para quem lava em casa quanto para quem usa lavanderia. Conhecer as técnicas certas é o primeiro passo para tomar decisões melhores.",
      },
      { type: "heading", id: "sec1", text: "Os 10 segredos revelados" },
      { type: "tipNumber", number: 1, title: "Leia a etiqueta — sempre", text: "Parece óbvio, mas 70% das pessoas nunca leram a etiqueta das roupas que possuem. Os símbolos indicam temperatura máxima, se pode torcer, se vai à secadora e muito mais. Ignorá-los é a causa número um de roupas estragadas." },
      { type: "tipNumber", number: 2, title: "Separe por cor E por tipo de tecido", text: "Separar claro e escuro é básico. Mas separar por tecido — algodão com algodão, sintéticos com sintéticos — é o que os profissionais fazem. Tecidos diferentes precisam de temperaturas e centrifugações diferentes." },
      { type: "tipNumber", number: 3, title: "Lave as roupas do avesso", text: "Virar as peças antes de colocar na máquina protege a parte externa da roupa do atrito, preserva estampas e evita o desbotamento. Simples e muito eficaz." },
      { type: "tipNumber", number: 4, title: "Use a temperatura correta — e menos quente do que você pensa", text: "A maioria das roupas fica perfeitamente limpa em água fria ou morna (30°C). Temperaturas altas são necessárias apenas para roupas de cama e banho que precisam de higienização profunda. Calor excessivo é o principal causador de encolhimento." },
      { type: "tipNumber", number: 5, title: "Não sobrecarregue a máquina", text: "Uma máquina cheia demais não lava bem — e ainda causa mais atrito entre as peças, acelerando o desgaste. O ideal é encher até 3/4 da capacidade para que as roupas possam se mover livremente." },
      {
        type: "blockquote",
        text: "A roupa que dura mais não é necessariamente a mais cara. É a que recebe o cuidado certo na lavagem, desde o primeiro uso.",
        cite: "Ana Silva, Co-fundadora da Lavanderia 5 Estrelas",
      },
      { type: "tipNumber", number: 6, title: "Prefira sabão líquido para peças delicadas", text: "Sabão em pó pode deixar resíduos em tecidos delicados como seda, viscose e malha fina. O detergente líquido dissolve melhor e é mais gentil com fibras sensíveis." },
      { type: "tipNumber", number: 7, title: "Menos sabão do que a embalagem indica", text: "A quantidade sugerida nos rótulos geralmente é exagerada. Excesso de sabão não enxagua completamente, deixa resíduos no tecido que atraem sujeira e endurecem a fibra com o tempo. Use 20% a menos." },
      { type: "tipNumber", number: 8, title: "Seque à sombra e em cabide sempre que possível", text: "O sol forte desvanece as cores progressivamente. Secar em cabide mantém o caimento das peças. Centrifugar em alta velocidade pode deformar elásticos e desgastar tecidos mais finos." },
      { type: "tipNumber", number: 9, title: "Trate manchas imediatamente — antes de lavar", text: "Jogar uma roupa manchada direto na máquina pode fixar a mancha permanentemente. Trate antes: água fria e um pouco de sabão de coco resolvem a maioria das manchas se agidos na hora." },
      { type: "tipNumber", number: 10, title: "Saiba quando é hora de chamar os profissionais", text: "Ternos, blazers, seda, cashmere, linho e peças com bordados ou aplicações merecem cuidado especializado. Tentar lavar em casa pode resultar em danos irreversíveis. O custo de uma lavagem a seco é sempre menor que o de uma peça danificada." },
      { type: "heading", id: "sec2", text: "Resumo rápido por tipo de tecido" },
      {
        type: "table",
        headers: ["Tecido", "Temperatura", "Centrifugação", "Secagem"],
        rows: [
          ["Algodão comum", "30–40°C", "Média", "Secadora ou sol"],
          ["Jeans", "30°C (avesso)", "Baixa", "Sombra + cabide"],
          ["Malha / Tricô", "30°C", "Baixa", "Estendida plana"],
          ["Seda / Viscose", "Frio / à mão", "Não centrifugar", "Sombra + cabide"],
          ["Linho", "40°C", "Baixa", "Sombra, levemente úmido"],
          ["Lã / Cashmere", "Lavagem a seco", "Não", "Plana, sombra"],
          ["Cama/banho", "60°C", "Alta", "Secadora ou sol"],
        ],
      },
      { type: "heading", id: "sec3", text: "Quando vale a pena usar uma lavanderia profissional?" },
      {
        type: "paragraph",
        text: "Essa é a pergunta que mais recebemos dos nossos clientes. A resposta é simples: **sempre que você tiver dúvida sobre como tratar uma peça, chame um profissional.** O custo de uma lavagem especializada é muito menor do que o de substituir uma peça danificada.",
      },
      {
        type: "list",
        items: [
          "Peças sociais como ternos, blazers e vestidos de festa",
          "Tecidos nobres: seda, cashmere, lã, linho",
          "Manchas difíceis que não saíram em casa",
          "Edredons, cobertores e tapetes (difíceis de lavar e secar completamente em casa)",
          "Roupas com bordados, aplicações ou estrutura interna",
        ],
      },
      {
        type: "callout",
        icon: Leaf,
        title: "Dica extra: sustentabilidade no armário",
        text: "Roupas bem cuidadas duram mais — e isso é a forma mais sustentável de consumo. Cada peça que você conserva por mais 2 ou 3 anos representa economia de água, energia e material que seriam usados na produção de uma nova.",
      },
      { type: "heading", id: "sec4", text: "Conclusão" },
      {
        type: "paragraph",
        text: "Cuidar bem das roupas não exige muito esforço — exige atenção e os hábitos certos. Com esses 10 segredos, você vai perceber uma diferença real na durabilidade e na aparência das suas peças ao longo do tempo.",
      },
      {
        type: "paragraph",
        text: "E quando precisar de um cuidado especializado, a **Lavanderia 5 Estrelas** está aqui. Coletamos, cuidamos e entregamos com qualidade profissional — para que você nunca precise se preocupar com as suas roupas.",
      },
      {
        type: "cta",
        icon: WashingMachine,
        title: "Quer cuidado profissional para as suas roupas?",
        text: "Coletamos em domicílio, lavamos com qualidade superior e entregamos no prazo. Primeiro pedido com 20% de desconto.",
        href: "/#contato",
        label: "Solicitar orçamento grátis",
      },
    ],
  },
  {
    slug: "separar-roupas",
    title: "Como separar roupas para lavar sem errar nunca mais",
    subtitle:
      "A separação correta é o primeiro passo para uma lavagem perfeita. Aprenda a técnica definitiva para proteger suas peças.",
    excerpt:
      "A separação correta é o primeiro passo para uma lavagem perfeita. Aprenda a técnica definitiva.",
    category: "dicas",
    date: "2026-01-10",
    dateLabel: "10 jan 2026",
    readTime: "4 min",
    author: { name: "Ana Silva", role: "Co-fundadora & Especialista em Qualidade", initials: "AS" },
    heroImage:
      "https://images.unsplash.com/photo-1692576855758-318a1fa8ff6d?q=80&w=1400&auto=format&fit=crop",
    tags: ["lavar roupa", "organização", "lavanderia", "dicas domésticas", "cuidados básicos"],
    toc: [
      { id: "sec1", label: "Passo a passo da triagem" },
      { id: "sec2", label: "Tabela de agrupamento" },
      { id: "sec3", label: "Checklist pré-lavagem" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: 'Você já tirou uma camiseta branca da máquina e descobriu que ela agora é rosa claro? Ou pior, encontrou fiapos de uma toalha grudados em toda a sua calça preta favorita? **O erro não está na máquina, mas na triagem inicial.**',
      },
      {
        type: "paragraph",
        text: "Separar as roupas pode parecer uma tarefa tediosa, mas é o que define se sua peça vai durar anos ou apenas alguns meses. Na Lavanderia 5 Estrelas, este é o processo mais rigoroso que temos. Vamos te ensinar como fazer como um profissional.",
      },
      {
        type: "callout",
        icon: Zap,
        title: "Regra de Ouro",
        text: "Na dúvida, nunca misture. Se você não tem certeza se uma peça solta tinta, lave-a separadamente ou faça o teste da haste de algodão úmida na costura interna.",
      },
      { type: "heading", id: "sec1", text: "O passo a passo da triagem perfeita" },
      { type: "tipNumber", number: 1, title: "Divisão por cores (o básico essencial)", text: "Crie três pilhas principais: brancas (puras), claras (pastéis, cinza mescla, bege) e escuras (preto, marinho, jeans, marrom). Peças vermelhas ou coloridas vibrantes devem ser lavadas sozinhas nas primeiras vezes." },
      { type: "tipNumber", number: 2, title: "Divisão por peso e textura", text: 'Nunca lave jeans com camisetas finas. O peso do jeans molhado e o atrito do tecido grosso vão esgarçar e criar "bolinhas" nas peças mais leves. Agrupe tecidos pesados com pesados, e delicados com delicados.' },
      { type: "tipNumber", number: 3, title: "O critério do nível de sujeira", text: "Roupas de academia (com suor e bactérias) ou panos de prato não devem ser misturados com roupas íntimas ou fronhas, mesmo que tenham a mesma cor. O nível de higienização necessário é diferente." },
      {
        type: "blockquote",
        text: "Separar roupas por cor evita manchas, mas separar por tipo de fibra evita o desgaste prematuro do tecido.",
        cite: "Equipe Técnica Lavanderia 5 Estrelas",
      },
      { type: "heading", id: "sec2", text: "Tabela de agrupamento recomendado" },
      {
        type: "table",
        headers: ["Grupo", "O que inclui", "Ciclo recomendado"],
        rows: [
          ["Brancas", "Camisetas, meias, lençóis brancos", "Longo / Água morna"],
          ["Escuras/Jeans", "Jeans, calças pretas, azul marinho", "Médio / Água fria"],
          ["Delicados", "Lingerie, seda, blusas finas", "Suave / Manual"],
          ["Banho", "Toalhas e roupões", "Pesado (separado de tudo)"],
        ],
      },
      { type: "heading", id: "sec3", text: "Checklist antes de fechar a porta da máquina" },
      {
        type: "paragraph",
        text: 'Antes de apertar o botão "Iniciar", faça esta varredura rápida para evitar acidentes domésticos comuns:',
      },
      {
        type: "list",
        items: [
          "**Esvazie os bolsos:** moedas podem travar a bomba da máquina e papéis criam sujeira em todas as peças.",
          "**Feche zíperes:** os dentes do zíper aberto funcionam como serras em outros tecidos durante a agitação.",
          "**Abra os botões:** lavar camisas abotoadas força a costura dos botões e a casa da peça.",
          "**Vire estampas para dentro:** protege a estampa ou bordado do atrito.",
        ],
      },
      { type: "heading", id: "sec4", text: "Conclusão" },
      {
        type: "paragraph",
        text: "Pode parecer que você gasta mais tempo separando, mas você economiza muito mais tempo (e dinheiro) não precisando repor roupas estragadas ou tentando tirar manchas de transferência de cor.",
      },
      {
        type: "cta",
        icon: Sparkles,
        title: "Cansado de separar montanhas de roupa?",
        text: "Nós fazemos todo esse trabalho por você. Triagem profissional, lavagem por tipo de fibra e entrega impecável. Use o cupom BLOG20.",
        href: "/#planos",
        label: "Ver planos de lavanderia",
      },
    ],
  },
  {
    slug: "lavar-terno-blazer",
    title: "Guia completo para lavar terno e blazer sem danificar",
    subtitle:
      "Peças sociais merecem atenção especial. Saiba quando lavar em casa e quando é hora de chamar os profissionais.",
    excerpt:
      "Peças sociais merecem atenção especial. Saiba quando lavar em casa e quando é hora de chamar os profissionais.",
    category: "cuidados",
    date: "2026-01-05",
    dateLabel: "5 jan 2026",
    readTime: "7 min",
    author: { name: "Equipe Técnica 5 Estrelas", role: "Especialistas em Higienização Têxtil", initials: "ET" },
    heroImage:
      "https://images.unsplash.com/photo-1585412459212-8def26f7e84c?q=80&w=1400&auto=format&fit=crop",
    tags: ["terno", "alfaiataria", "blazer", "lavagem a seco", "dicas de moda masculina"],
    toc: [
      { id: "sec1", label: "Quando lavar em casa" },
      { id: "sec2", label: "Manutenção preventiva" },
      { id: "sec3", label: "Tabela comparativa" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: "Diferente de uma camiseta de algodão, um terno ou blazer possui uma construção interna complexa. Entre o tecido externo e o forro, existem camadas de **entretela, ombreiras e crinas** que dão forma ao peitoral e aos ombros.",
      },
      {
        type: "paragraph",
        text: 'O maior perigo de lavar essas peças em casa não é apenas o tecido desbotar, mas sim essas camadas internas se descolarem ou encolherem de forma desigual, criando bolhas e deformações irreversíveis conhecidas no setor como "delaminação".',
      },
      {
        type: "callout",
        icon: AlertTriangle,
        title: "Alerta vermelho",
        text: "Se o seu terno for de **lã fria (Super 100, 120, 150)**, nunca, sob hipótese alguma, ele deve tocar na água. Nestes casos, a lavagem a seco profissional é a única opção segura.",
      },
      { type: "heading", id: "sec1", text: "Quando você pode (e não pode) lavar em casa" },
      { type: "tipNumber", number: 1, title: "Analise a composição do tecido", text: 'Blazers de sarja, algodão ou tecidos sintéticos sem estrutura rígida (aqueles "moles" de estilo casual) podem ser lavados em casa com cautela extrema. Ternos estruturados de alfaiataria exigem cuidado profissional.' },
      { type: "tipNumber", number: 2, title: 'O teste da "entretela colada"', text: 'Muitos blazers modernos usam entretela termocolante. Se você lavar com água quente ou usar centrifugação, a cola derrete ou quebra, resultando naquelas "bolhas" no peito do paletó que não saem nem com ferro de passar.' },
      { type: "heading", id: "sec2", text: "Manutenção preventiva: lave menos, dure mais" },
      {
        type: "paragraph",
        text: "Ternos não precisam ser lavados após cada uso. Siga estes passos profissionais para prolongar a vida da peça:",
      },
      { type: "tipNumber", number: 3, title: "Escovação e ar livre", text: 'Após o uso, use uma escova de cerdas macias para remover poeira e partículas que cortam as fibras do tecido com o tempo. Deixe a peça "descansar" fora do guarda-roupa por 24h antes de guardar.' },
      { type: "tipNumber", number: 4, title: "Use cabides largos (anatômicos)", text: "Nunca pendure um paletó em cabides finos de metal. Isso deforma as ombreiras. Use cabides de madeira ou plástico grosso que preencham toda a largura dos ombros." },
      {
        type: "blockquote",
        text: "Um terno de boa qualidade é feito para durar décadas. O que o destrói não é o tempo, mas o excesso de produtos químicos caseiros e o calor excessivo do ferro.",
        cite: "Ana Silva, Especialista em Alfaiataria",
      },
      { type: "heading", id: "sec3", text: "Tabela: lavagem caseira vs. profissional" },
      {
        type: "table",
        headers: ["Tipo de peça", "Método seguro", "Frequência"],
        rows: [
          ["Terno de lã / seda", "Apenas lavanderia (seco)", "1 a 2 vezes por ano"],
          ["Blazer casual (algodão)", "Manual / água fria", "Sempre que houver odores"],
          ["Forro com manchas", "Limpeza localizada", "Imediato"],
          ["Linho social", "Lavagem profissional (úmida)", "Após uso intenso"],
        ],
      },
      { type: "heading", id: "sec4", text: "Conclusão: o risco vale a pena?" },
      {
        type: "paragraph",
        text: "Economizar o valor de uma lavagem profissional e acabar com um terno de R$ 1.500,00 deformado é um erro comum. Use a lavagem caseira apenas para refrescar a peça e conte com especialistas para a higienização profunda.",
      },
      {
        type: "cta",
        icon: Shirt,
        title: "Seu traje social em mãos de especialistas",
        text: "Utilizamos tecnologia de lavagem a seco que remove odores e manchas sem afetar as fibras ou a estrutura do seu terno. Delivery grátis para ternos completos.",
        href: "/#contato",
        label: "Agendar coleta de traje social",
      },
    ],
  },
  {
    slug: "etiquetas-lavagem",
    title: "Desvendando as etiquetas de lavagem: o guia completo dos símbolos",
    subtitle:
      "Aquelas figuras misteriosas na etiqueta das roupas têm um significado muito importante. Entendê-las pode salvar suas peças favoritas de uma catástrofe na máquina.",
    excerpt:
      "Aquelas figuras misteriosas na etiqueta das roupas têm um significado muito importante. Entendê-las pode salvar suas peças favoritas de uma catástrofe na máquina.",
    category: "cuidados",
    date: "2025-12-08",
    dateLabel: "8 dez 2025",
    readTime: "8 min",
    author: { name: "Ana Silva", role: "Especialista em Qualidade · Lavanderia 5 Estrelas", initials: "AS" },
    heroImage:
      "https://plus.unsplash.com/premium_photo-1673356301514-2cad91907f74?q=80&w=1400&auto=format&fit=crop",
    tags: ["etiquetas", "símbolos de lavagem", "guia técnico", "cuidados com tecidos", "manual da roupa"],
    toc: [
      { id: "sec1", label: "Os 5 símbolos fundamentais" },
      { id: "sec2", label: "Tabela de consulta rápida" },
      { id: "sec3", label: "Riscos da lavagem incorreta" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: 'Você sabia que a maioria dos danos têxteis ocorre porque o consumidor simplesmente ignorou — ou não entendeu — a etiqueta da peça? Na **Lavanderia 5 Estrelas**, a primeira coisa que fazemos ao receber uma roupa é a leitura técnica desse "DNA".',
      },
      {
        type: "paragraph",
        text: "Os símbolos seguem um padrão internacional (ISO), mas podem ser confusos. Eles são divididos em 5 categorias principais: **lavagem, alvejamento, secagem, passadoria e limpeza profissional.**",
      },
      {
        type: "callout",
        icon: Lightbulb,
        title: "Dica de especialista",
        text: "Se a etiqueta incomoda a pele e você precisar cortá-la, tire uma foto dela antes ou guarde-a em um caderno de referências para não perder as instruções de cuidado daquela peça específica.",
      },
      { type: "heading", id: "sec1", text: "Os 5 símbolos fundamentais" },
      { type: "tipNumber", number: 1, title: "O balde (lavagem)", text: "Indica se a peça pode ser lavada em máquina. O número dentro do balde (ex: 30°, 40°) é a temperatura máxima permitida. Um traço abaixo do balde pede um ciclo delicado; dois traços pedem um ciclo extra suave." },
      { type: "tipNumber", number: 2, title: "O triângulo (alvejamento)", text: 'Regra de ouro: um triângulo vazio permite cloro. Um triângulo com dois riscos diagonais permite apenas alvejante sem cloro. Um triângulo com um "X" em cima significa: **nunca use alvejante**.' },
      { type: "tipNumber", number: 3, title: "O quadrado (secagem)", text: 'Um círculo dentro do quadrado significa que pode ir à secadora. Pontos dentro do círculo indicam a temperatura (um ponto = baixa, dois pontos = média). Se houver um "X", seque apenas no varal.' },
      { type: "heading", id: "sec2", text: "Tabela de consulta rápida" },
      {
        type: "table",
        headers: ["Símbolo", "Significado", "O que fazer"],
        rows: [
          ["Balde com mão", "Lavar à mão", "Não use máquina, lave no balde ou tanque."],
          ["Círculo", "Lavagem a seco", "Leve a uma lavanderia profissional."],
          ["Ferro com pontos", "Temperatura de passar", "1 ponto = 110°C, 2 pontos = 150°C, 3 pontos = 200°C."],
          ["Quadrado com traço horizontal", "Secar na horizontal", "Peças que deformam no cabide (como tricô)."],
        ],
      },
      { type: "heading", id: "sec3", text: "Sinais de que você deve procurar um profissional" },
      {
        type: "paragraph",
        text: "Muitas vezes, a etiqueta traz o símbolo de um círculo, que indica limpeza profissional. Tentar ignorar esse símbolo e usar água em casa pode causar:",
      },
      {
        type: "list",
        items: [
          "**Encolhimento excessivo:** fibras como a viscose podem encolher até 3 números.",
          "**Perda de brilho:** a seda perde sua característica luminosa com sabão comum.",
          "**Danos na cor:** tinturas de alta qualidade podem migrar se não forem tratadas com solventes específicos.",
        ],
      },
      {
        type: "blockquote",
        text: "A etiqueta não é uma sugestão, é a garantia de que sua roupa continuará com a mesma aparência do dia em que saiu da loja.",
        cite: "Ana Silva, Especialista têxtil",
      },
      { type: "heading", id: "sec4", text: "Conclusão" },
      {
        type: "paragraph",
        text: "Da próxima vez que for lavar uma roupa nova, gaste 10 segundos lendo a etiqueta. Esse pequeno hábito economiza centenas de reais ao longo do ano em roupas que deixam de ser descartadas precocemente.",
      },
      {
        type: "cta",
        icon: ClipboardList,
        title: "Confuso com os símbolos? Nós cuidamos disso!",
        text: "Nossa equipe faz a leitura técnica de cada peça e aplica o método exato recomendado pelo fabricante. Segurança total para o seu guarda-roupa.",
        href: "/#contato",
        label: "Falar com um especialista agora",
      },
    ],
  },
  {
    slug: "frequencia-lavar-lencois",
    title: "Com que frequência você deve lavar lençóis e toalhas? A resposta vai te surpreender",
    subtitle:
      "A higiene de cama e banho é mais importante do que parece para a saúde da família. Especialistas recomendam frequências diferentes para cada peça.",
    excerpt:
      "A higiene de cama e banho é mais importante do que parece para a saúde da família. Especialistas recomendam frequências diferentes para cada peça — descubra o guia definitivo.",
    category: "dicas",
    date: "2025-12-15",
    dateLabel: "15 dez 2025",
    readTime: "5 min",
    author: { name: "Ana Silva", role: "Co-fundadora & Especialista em Qualidade", initials: "AS" },
    heroImage:
      "https://images.unsplash.com/photo-1666934209606-a955a12edd63?q=80&w=1400&auto=format&fit=crop",
    tags: ["cama e banho", "higiene", "lençóis", "toalhas", "saúde da família"],
    toc: [
      { id: "sec1", label: "Quanto tempo cada peça aguenta" },
      { id: "sec2", label: "Tabela de frequências" },
      { id: "sec3", label: "Quando lavar com mais frequência" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: "Todos os dias, sem perceber, deixamos na cama e nas toalhas uma mistura de células de pele mortas, oleosidade natural, suor e ácaros de poeira. **Nada disso é visível a olho nu**, mas o acúmulo é real — e mais rápido do que a maioria das pessoas imagina.",
      },
      {
        type: "paragraph",
        text: "Na Lavanderia 5 Estrelas recebemos, todos os meses, roupas de cama e banho de centenas de famílias. Isso nos deu uma visão clara de quais peças realmente precisam de mais atenção — e quais aguentam mais alguns dias.",
      },
      {
        type: "callout",
        icon: Lightbulb,
        title: "Regra prática",
        text: "Em dias muito quentes, com transpiração acima do normal, ou se você dorme com pets na cama, reduza os intervalos abaixo pela metade.",
      },
      { type: "heading", id: "sec1", text: "Quanto tempo cada peça aguenta" },
      { type: "tipNumber", number: 1, title: "Fronhas — a cada 2 a 3 dias", text: "É a peça de maior contato direto com o rosto e o cabelo. Oleosidade da pele, produtos capilares e até resíduos de maquiagem se acumulam rápido e podem contribuir para cravos e irritações." },
      { type: "tipNumber", number: 2, title: "Lençóis — semanalmente", text: "Sete dias é o intervalo recomendado pela maioria dos dermatologistas. Suor e células de pele se acumulam ao longo da semana e servem de alimento para ácaros de poeira." },
      { type: "tipNumber", number: 3, title: "Toalhas de banho — a cada 3 usos", text: "O ambiente úmido do banheiro é perfeito para bactérias e fungos se desenvolverem na toalha entre um uso e outro. Deixá-la bem esticada para secar entre os usos ajuda a esticar esse intervalo com segurança." },
      { type: "tipNumber", number: 4, title: "Toalhas de rosto — diariamente ou a cada 2 dias", text: "Por terem contato direto e frequente com o rosto (às vezes várias vezes ao dia), acumulam oleosidade rapidamente. O ideal é ter mais de uma em rotação." },
      { type: "heading", id: "sec2", text: "Tabela de frequências recomendadas" },
      {
        type: "table",
        headers: ["Peça", "Frequência recomendada", "Sinal de que já passou da hora"],
        rows: [
          ["Fronha", "A cada 2–3 dias", "Manchas de oleosidade visíveis"],
          ["Lençol", "1x por semana", "Cheiro de suor mesmo após arejar"],
          ["Toalha de banho", "A cada 3 usos", "Textura áspera ou cheiro de mofo"],
          ["Toalha de rosto", "Diariamente / a cada 2 dias", "Perda de maciez ao toque"],
          ["Edredom / cobertor", "A cada 2–3 meses", "Acúmulo visível de poeira"],
        ],
      },
      {
        type: "blockquote",
        text: "Cama e banho são os itens têxteis com maior contato direto e prolongado com a pele. Manter a frequência certa de lavagem é tão importante para a saúde da família quanto a alimentação.",
        cite: "Equipe Técnica Lavanderia 5 Estrelas",
      },
      { type: "heading", id: "sec3", text: "Quando lavar com mais frequência" },
      {
        type: "list",
        items: [
          "**Alergias ou asma:** reduza os intervalos pela metade para diminuir a exposição a ácaros.",
          "**Pets dormindo na cama:** pelos e caspa animal aceleram o acúmulo de alérgenos.",
          "**Pele oleosa ou acne:** troque fronhas a cada 1–2 dias.",
          "**Calor intenso ou pós-treino:** aumente a frequência de lençóis e toalhas.",
          "**Alguém doente em casa:** lave imediatamente após a melhora para evitar recontaminação.",
        ],
      },
      { type: "heading", id: "sec4", text: "Conclusão" },
      {
        type: "paragraph",
        text: "Seguir esses intervalos não é exagero — é um hábito simples que protege a saúde da sua família e prolonga a vida útil das peças. E se a rotina não deixar tempo para isso, é exatamente para isso que existem os nossos planos mensais.",
      },
      {
        type: "cta",
        icon: WashingMachine,
        title: "Cama e banho sempre em dia, sem esforço",
        text: "Nossos planos mensais incluem coleta e entrega programada de lençóis, fronhas e toalhas — você nunca mais precisa se preocupar com a frequência ideal.",
        href: "/#planos",
        label: "Conhecer os planos mensais",
      },
    ],
  },
  {
    slug: "lavagem-ecologica",
    title: "Lavagem ecológica: como reduzir o impacto ambiental sem abrir mão da qualidade",
    subtitle:
      "Pequenas mudanças nos hábitos de lavagem podem economizar centenas de litros de água por mês — sem sacrificar o resultado.",
    excerpt:
      "Pequenas mudanças nos hábitos de lavagem podem economizar centenas de litros de água por mês.",
    category: "sustentabilidade",
    date: "2025-12-28",
    dateLabel: "28 dez 2025",
    readTime: "5 min",
    author: { name: "Ana Silva", role: "Co-fundadora & Especialista em Qualidade", initials: "AS" },
    heroImage:
      "https://plus.unsplash.com/premium_photo-1737180621286-c2250ccce178?q=80&w=1400&auto=format&fit=crop",
    tags: ["sustentabilidade", "economia de água", "lavagem ecológica", "meio ambiente"],
    toc: [
      { id: "sec1", label: "Hábitos que fazem diferença" },
      { id: "sec2", label: "Economia estimada" },
      { id: "sec3", label: "Por que isso importa" },
      { id: "sec4", label: "Conclusão" },
    ],
    content: [
      {
        type: "paragraph",
        text: "Uma máquina de lavar residencial comum consome entre 100 e 150 litros de água por ciclo. Multiplicado pelas lavagens de um mês inteiro, esse número surpreende — e mostra por que pequenas mudanças de hábito fazem uma diferença real no consumo de água de uma casa.",
      },
      {
        type: "callout",
        icon: Leaf,
        title: "Você sabia?",
        text: "Na Lavanderia 5 Estrelas, o reaproveitamento da água de enxágue no processo de pré-lavagem já reduziu nosso consumo de água em 35%, sem qualquer perda de qualidade no resultado final.",
      },
      { type: "heading", id: "sec1", text: "Hábitos que fazem diferença" },
      { type: "tipNumber", number: 1, title: "Lave sempre com carga cheia", text: "Meia carga gasta quase a mesma quantidade de água e energia que uma carga completa. Espere acumular o suficiente antes de ligar a máquina — ou centralize a lavagem da família em dias fixos da semana." },
      { type: "tipNumber", number: 2, title: "Prefira água fria sempre que possível", text: "Cerca de 90% da energia gasta em uma lavagem vai para aquecer a água. Roupas do dia a dia ficam perfeitamente limpas em ciclos frios ou mornos — reserve a água quente só para cama, banho e situações de higienização profunda." },
      { type: "tipNumber", number: 3, title: "Escolha produtos biodegradáveis", text: "Detergentes e amaciantes convencionais liberam fosfatos e tensoativos que sobrecarregam estações de tratamento de esgoto. Versões biodegradáveis e hipoalergênicas se decompõem com muito menos impacto ambiental." },
      { type: "tipNumber", number: 4, title: "Reaproveite a água de enxágue", text: "Em lavagens domésticas, a água do último enxágue (já sem sabão) pode ser reutilizada para pré-lavar peças muito sujas ou até para limpeza doméstica geral, como lavar quintal ou vaso sanitário." },
      { type: "heading", id: "sec2", text: "Economia estimada por hábito" },
      {
        type: "table",
        headers: ["Hábito", "Economia estimada"],
        rows: [
          ["Sempre lavar com carga cheia", "Até 30% menos água por peça lavada"],
          ["Preferir água fria", "Até 90% menos energia por ciclo"],
          ["Reaproveitar água de enxágue", "Até 20 litros reaproveitados por ciclo"],
          ["Produtos biodegradáveis", "Redução de poluentes no esgoto, não apenas em água"],
        ],
      },
      {
        type: "blockquote",
        text: "Sustentabilidade na lavanderia não é sobre gastar mais para ser ecológico — é sobre lavar com mais inteligência, o que quase sempre também economiza dinheiro.",
        cite: "Equipe Técnica Lavanderia 5 Estrelas",
      },
      { type: "heading", id: "sec3", text: "Por que isso importa" },
      {
        type: "list",
        items: [
          "**Redução na conta de água e luz** de casa, mês após mês.",
          "**Menos poluentes** liberados na rede de esgoto da cidade.",
          "**Roupas mais preservadas**, já que ciclos frios e produtos suaves também poupam as fibras.",
          "**Impacto coletivo**: multiplicado por milhares de famílias, pequenos hábitos geram economia real de um recurso escasso.",
        ],
      },
      { type: "heading", id: "sec4", text: "Conclusão" },
      {
        type: "paragraph",
        text: "Você não precisa escolher entre roupas impecáveis e responsabilidade ambiental. Com os hábitos certos — e, se preferir, com quem já aplica essas práticas profissionalmente — é possível ter os dois ao mesmo tempo.",
      },
      {
        type: "cta",
        icon: Droplets,
        title: "Lavagem de qualidade com consciência ambiental",
        text: "Já reduzimos nosso consumo de água em 35% com tecnologia moderna e reaproveitamento no processo de pré-lavagem. Experimente um serviço que cuida das suas roupas e do planeta.",
        href: "/sobre#historia",
        label: "Conhecer nossos valores",
      },
    ],
  },
  {
    slug: "plano-premium",
    title: "Lançamos o Plano Premium: lavagem ilimitada para quem exige o melhor",
    subtitle:
      "Coletas ilimitadas, serviço expresso incluso e atendimento prioritário — conheça o plano mais completo da Lavanderia 5 Estrelas.",
    excerpt:
      "Conheça todos os detalhes do nosso novo plano de assinatura com serviço expresso e coletas ilimitadas.",
    category: "novidades",
    date: "2025-12-20",
    dateLabel: "20 dez 2025",
    readTime: "3 min",
    author: { name: "Paulo Roberto", role: "Fundador e Diretor", initials: "PR" },
    heroImage:
      "https://plus.unsplash.com/premium_photo-1682309834966-485aedc99be5?q=80&w=1400&auto=format&fit=crop",
    tags: ["plano premium", "assinatura", "novidades", "planos mensais"],
    toc: [
      { id: "sec1", label: "O que está incluso" },
      { id: "sec2", label: "Para quem é o Plano Premium" },
      { id: "sec3", label: "Como assinar" },
    ],
    content: [
      {
        type: "paragraph",
        text: "Depois de ouvir centenas de clientes que já usavam nosso Plano Família e pediam por mais flexibilidade, chegou a hora de anunciar oficialmente: o **Plano Premium** já está disponível para assinatura.",
      },
      {
        type: "callout",
        icon: Sparkles,
        title: "Novidade",
        text: "O Plano Premium foi desenhado para famílias grandes e clientes que não abrem mão de rapidez: coletas ilimitadas, serviço expresso incluso e atendimento prioritário em todos os pedidos.",
      },
      { type: "heading", id: "sec1", text: "O que está incluso" },
      {
        type: "list",
        items: [
          "Para até **4 pessoas** na mesma assinatura",
          "**Lavagem e secagem** em todos os pedidos",
          "**Coletas ilimitadas** — sem limite de vezes por mês",
          "**Passadoria incluída** em todas as peças",
          "**Serviço expresso incluso**, sem custo adicional",
          "**Peças especiais ilimitadas** (cobertores, edredons, cortinas)",
          "**Atendimento prioritário** na fila de produção",
        ],
      },
      { type: "heading", id: "sec2", text: "Para quem é o Plano Premium" },
      {
        type: "paragraph",
        text: "Se a sua casa tem uma rotina intensa — filhos, esportes, trabalho fora — e você já sente que o volume de roupa nunca para de crescer, o Premium foi feito para você. Também é a escolha certa para quem valoriza previsibilidade: um valor fixo mensal, sem surpresas, com prioridade garantida mesmo nos dias de maior demanda.",
      },
      {
        type: "table",
        headers: ["", "Plano Família", "Plano Premium"],
        rows: [
          ["Pessoas incluídas", "3", "4"],
          ["Coletas por mês", "4 coletas + 4 entregas", "Ilimitadas"],
          ["Passadoria", "Incluída", "Incluída"],
          ["Serviço expresso", "Não incluso", "Incluso"],
          ["Peças especiais", "2 por mês", "Ilimitadas"],
          ["Atendimento", "Padrão", "Prioritário"],
        ],
      },
      {
        type: "blockquote",
        text: "Criamos o Premium porque percebemos que 'ilimitado' não deveria significar apenas mais peças — deveria significar zero preocupação, do início ao fim do mês.",
        cite: "Paulo Roberto, Fundador da Lavanderia 5 Estrelas",
      },
      { type: "heading", id: "sec3", text: "Como assinar" },
      {
        type: "paragraph",
        text: "A assinatura pode ser feita diretamente pela seção de planos do nosso site ou por WhatsApp. Não é necessário cartão de crédito para começar — aceitamos boleto mensal, sem multa de cancelamento após 6 meses.",
      },
      {
        type: "cta",
        icon: Crown,
        title: "Experimente o Plano Premium",
        text: "Coletas ilimitadas, serviço expresso incluso e atendimento prioritário — por um valor fixo mensal, sem surpresas.",
        href: "/#planos",
        label: "Assinar o Plano Premium",
      },
    ],
  },
];

// Listing views (cards, sidebars, featured post) never render the article body,
// and `content` blocks hold non-serializable icon components — so listings use
// this lighter shape, which is safe to pass across the server/client boundary.
export type PostSummary = Omit<Post, "content" | "toc">;

function toSummary(post: Post): PostSummary {
  const { slug, title, subtitle, excerpt, category, date, dateLabel, readTime, author, heroImage, tags } = post;
  return { slug, title, subtitle, excerpt, category, date, dateLabel, readTime, author, heroImage, tags };
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}

export function getRelatedPosts(slug: string, limit = 3): PostSummary[] {
  const current = getPostBySlug(slug);
  if (!current) return POSTS.filter((post) => post.slug !== slug).slice(0, limit).map(toSummary);

  const others = POSTS.filter((post) => post.slug !== slug);
  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);

  return [...sameCategory, ...rest].slice(0, limit).map(toSummary);
}

export function getPopularPosts(limit = 4): PostSummary[] {
  return POSTS.slice(0, limit).map(toSummary);
}

export function getAllPostSummaries(): PostSummary[] {
  return POSTS.map(toSummary);
}

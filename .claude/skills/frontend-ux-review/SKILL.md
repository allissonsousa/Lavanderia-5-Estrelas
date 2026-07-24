---
name: frontend-ux-review
description: Revisa telas e componentes de frontend sob a ótica de UX/UI, apoiada em benchmarking de referências de mercado (concorrentes de lavanderia/serviços sob demanda), focando em eficiência de venda (conversão) e facilidade de uso. Usar ao revisar ou implementar páginas, formulários, CTAs, navegação ou qualquer interface voltada ao cliente antes de publicar.
---

# Revisão de UX/UI orientada a conversão, usabilidade e benchmarking de mercado

Esta skill guia uma revisão de frontend em três lentes complementares:
**benchmarking de mercado** (o que referências reais do mesmo segmento — ou de segmentos adjacentes mais maduros em UX — já validaram),
**eficiência de venda** (a interface ajuda a converter o visitante em cliente?)
e **facilidade de uso** (o visitante consegue realizar a tarefa sem esforço ou confusão?).

O produto em questão é uma **lavanderia com coleta/entrega e calculadora de preços online** (Lavanderia 5 Estrelas). Referências de mercado devem ser buscadas com esse contexto específico em mente — não genéricas ("boas práticas de UI"), mas do nicho real ou de nichos com o mesmo tipo de tela (calculadora de preço, agendamento de coleta, planos de assinatura).

## Quando usar
- Antes de publicar uma página nova ou alteração visível ao usuário (landing page, formulário de contato/agendamento, catálogo de serviços, checkout).
- Quando o pedido envolver "revisar design", "melhorar conversão", "deixar mais fácil de usar", "comparar com o mercado" ou similar.
- Não usar para revisão de código puramente técnica (performance de build, arquitetura JS) — isso é escopo de outra revisão.

## Processo

1. **Pesquise referências de mercado antes de opinar.**
   Antes de aplicar heurísticas genéricas, busque exemplos reais e recentes para ancorar a revisão em evidência, não em gosto pessoal:
   - Use `WebSearch` com queries específicas ao tipo de tela sendo revisada, não genéricas. Exemplos: "lavanderia delivery app pricing page", "dry cleaning pickup service website design", "laundry subscription plans landing page", "on-demand laundry service UX", "serviço de lavanderia com coleta site preço".
   - Priorize: (a) concorrentes diretos do nicho de lavanderia/dry-cleaning com coleta e entrega (ex.: Rinse, Cleanly, Poplin, FlyCleaners, ou equivalentes brasileiros); (b) produtos de segmentos adjacentes que resolvem o mesmo *tipo* de tela com UX mais madura — apps de delivery/food para carrinho e resumo de pedido (equivalente à calculadora de preços), fintechs/assinaturas para páginas de planos, marketplaces de serviço para prova social e agendamento.
   - Use `WebFetch` em 2–4 dos resultados mais relevantes para extrair padrões concretos (não só a primeira impressão): como o CTA principal é posicionado, como o preço é comunicado, como o resumo do pedido é estruturado, como a prova social aparece, como o formulário de agendamento reduz fricção.
   - Se não houver acesso à internet no momento, siga a revisão apenas com as heurísticas das etapas 3–10 e **declare explicitamente no relatório** que o benchmarking ao vivo não foi feito, em vez de inventar referências.
   - Anote 2–3 referências concretas (nome do produto/concorrente + o padrão específico observado) para citar como evidência nos achados das etapas seguintes.

2. **Identifique o objetivo de negócio da tela.**
   Pergunte: qual ação o dono do negócio quer que o visitante tome aqui (ligar, agendar, pedir orçamento, comprar)? Toda a revisão seguinte é julgada em relação a essa ação.

3. **Hierarquia visual e CTA (call-to-action).**
   - Existe um único CTA primário claro, visualmente dominante?
   - CTAs secundários não competem visualmente com o primário?
   - O CTA está visível sem rolar a página (acima da dobra) pelo menos uma vez?
   - O texto do botão descreve a ação ("Agendar coleta") em vez de genérico ("Enviar")?

4. **Clareza da proposta de valor.**
   - Em até 5 segundos de leitura, dá para entender o que é oferecido e por quê escolher essa empresa?
   - Diferenciais (preço, rapidez, qualidade, confiança) aparecem perto do topo, não enterrados no rodapé?

5. **Fricção no fluxo.**
   - Formulários pedem só os campos essenciais para o próximo passo?
   - Número de cliques/etapas até a conversão é mínimo?
   - Existem obstáculos desnecessários (cadastro obrigatório, campos ambíguos, falta de feedback de erro)?

6. **Confiança e prova social.**
   - Há sinais de confiança visíveis (avaliações, depoimentos, endereço físico, WhatsApp/telefone visível, selos)?
   - Informações de contato são fáceis de encontrar em qualquer página?

7. **Usabilidade (heurísticas básicas).**
   - Navegação consistente entre páginas (mesmo header/menu)?
   - Estados de link/botão (hover, foco, ativo) são visíveis?
   - Mensagens de erro/sucesso são claras e aparecem perto do campo relevante?
   - Textos evitam jargão técnico desnecessário para o público-alvo.

8. **Responsividade e mobile.**
   - Teste mental (ou real, via devtools) em largura de celular: CTA continua acessível sem zoom/scroll horizontal?
   - Áreas de toque (botões, links) têm tamanho adequado (~44px) para dedo?

9. **Performance percebida.**
   - Imagens grandes têm peso otimizado ou lazy loading?
   - A página parece "carregar rápido" (algo visível aparece cedo) mesmo em conexão lenta?

10. **Acessibilidade básica.**
    - Contraste de texto suficiente sobre o fundo?
    - Imagens relevantes têm `alt` descritivo?
    - Formulários têm `label` associado a cada campo?

## Formato do relatório

Para cada achado, reporte:
- **Onde**: arquivo e trecho/linha.
- **O que**: o problema observado (não uma opinião genérica).
- **Por que importa**: qual métrica de negócio ou usabilidade é afetada (ex: "reduz taxa de conversão porque o CTA fica abaixo da dobra no mobile").
- **Referência de mercado** (quando aplicável): produto/concorrente observado no benchmarking da etapa 1 que valida a sugestão (ex: "Rinse e Cleanly colocam o resumo do pedido fixo/sticky na lateral, igual sugerido aqui"). Se o achado vem só de heurística geral, sem referência direta, diga isso explicitamente em vez de forçar uma citação.
- **Sugestão**: mudança concreta e mínima — não redesign completo.

Ordene os achados do que mais afeta conversão/usabilidade para o que menos afeta.

Ao final do relatório, inclua uma seção curta **"Referências consultadas"** listando os produtos/sites usados no benchmarking e, em uma frase, o que cada um contribuiu para a análise.

## O que evitar
- Não sugerir adicionar frameworks, bibliotecas de UI pesadas ou redesign estrutural quando um ajuste pontual (CSS, ordem de elementos, texto do botão) resolve.
- Não confundir preferência estética pessoal com problema de usabilidade — cada achado deve ser justificável por um princípio de UX ou impacto de conversão, não só gosto.
- Não propor mudanças que exijam nova infraestrutura (backend, analytics) a menos que explicitamente pedido.
- Não copiar um padrão de concorrente só porque ele existe — toda referência de mercado deve ser acompanhada da razão de UX/conversão pela qual ela se aplica aqui, e adaptada à identidade visual e à paleta já definidas no site.
- Não inventar referências de mercado que não foram de fato pesquisadas nesta sessão (não cite "concorrentes" genéricos de memória sem tê-los buscado/verificado via `WebSearch`/`WebFetch`).

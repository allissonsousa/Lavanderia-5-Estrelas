---
name: frontend-ux-review
description: Revisa telas e componentes de frontend sob a ótica de UX/UI, focando em eficiência de venda (conversão) e facilidade de uso. Usar ao revisar ou implementar páginas, formulários, CTAs, navegação ou qualquer interface voltada ao cliente antes de publicar.
---

# Revisão de UX/UI orientada a conversão e usabilidade

Esta skill guia uma revisão de frontend em duas lentes complementares:
**eficiência de venda** (a interface ajuda a converter o visitante em cliente?)
e **facilidade de uso** (o visitante consegue realizar a tarefa sem esforço ou confusão?).

## Quando usar
- Antes de publicar uma página nova ou alteração visível ao usuário (landing page, formulário de contato/agendamento, catálogo de serviços, checkout).
- Quando o pedido envolver "revisar design", "melhorar conversão", "deixar mais fácil de usar" ou similar.
- Não usar para revisão de código puramente técnica (performance de build, arquitetura JS) — isso é escopo de outra revisão.

## Processo

1. **Identifique o objetivo de negócio da tela.**
   Pergunte: qual ação o dono do negócio quer que o visitante tome aqui (ligar, agendar, pedir orçamento, comprar)? Toda a revisão seguinte é julgada em relação a essa ação.

2. **Hierarquia visual e CTA (call-to-action).**
   - Existe um único CTA primário claro, visualmente dominante?
   - CTAs secundários não competem visualmente com o primário?
   - O CTA está visível sem rolar a página (acima da dobra) pelo menos uma vez?
   - O texto do botão descreve a ação ("Agendar coleta") em vez de genérico ("Enviar")?

3. **Clareza da proposta de valor.**
   - Em até 5 segundos de leitura, dá para entender o que é oferecido e por quê escolher essa empresa?
   - Diferenciais (preço, rapidez, qualidade, confiança) aparecem perto do topo, não enterrados no rodapé?

4. **Fricção no fluxo.**
   - Formulários pedem só os campos essenciais para o próximo passo?
   - Número de cliques/etapas até a conversão é mínimo?
   - Existem obstáculos desnecessários (cadastro obrigatório, campos ambíguos, falta de feedback de erro)?

5. **Confiança e prova social.**
   - Há sinais de confiança visíveis (avaliações, depoimentos, endereço físico, WhatsApp/telefone visível, selos)?
   - Informações de contato são fáceis de encontrar em qualquer página?

6. **Usabilidade (heurísticas básicas).**
   - Navegação consistente entre páginas (mesmo header/menu)?
   - Estados de link/botão (hover, foco, ativo) são visíveis?
   - Mensagens de erro/sucesso são claras e aparecem perto do campo relevante?
   - Textos evitam jargão técnico desnecessário para o público-alvo.

7. **Responsividade e mobile.**
   - Teste mental (ou real, via devtools) em largura de celular: CTA continua acessível sem zoom/scroll horizontal?
   - Áreas de toque (botões, links) têm tamanho adequado (~44px) para dedo?

8. **Performance percebida.**
   - Imagens grandes têm peso otimizado ou lazy loading?
   - A página parece "carregar rápido" (algo visível aparece cedo) mesmo em conexão lenta?

9. **Acessibilidade básica.**
   - Contraste de texto suficiente sobre o fundo?
   - Imagens relevantes têm `alt` descritivo?
   - Formulários têm `label` associado a cada campo?

## Formato do relatório

Para cada achado, reporte:
- **Onde**: arquivo e trecho/linha.
- **O que**: o problema observado (não uma opinião genérica).
- **Por que importa**: qual métrica de negócio ou usabilidade é afetada (ex: "reduz taxa de conversão porque o CTA fica abaixo da dobra no mobile").
- **Sugestão**: mudança concreta e mínima — não redesign completo.

Ordene os achados do que mais afeta conversão/usabilidade para o que menos afeta.

## O que evitar
- Não sugerir adicionar frameworks, bibliotecas de UI pesadas ou redesign estrutural quando um ajuste pontual (CSS, ordem de elementos, texto do botão) resolve.
- Não confundir preferência estética pessoal com problema de usabilidade — cada achado deve ser justificável por um princípio de UX ou impacto de conversão, não só gosto.
- Não propor mudanças que exijam nova infraestrutura (backend, analytics) a menos que explicitamente pedido.

// SABORES da Soso & Lala (tabela oficial, R$ 10,00 cada). Para mudar, edite só aqui.
// nome = rótulo curto (grade do flyer) · titulo/desc = vídeo do cardápio
// fill/fill2 = cor do creme (cima/baixo) · dot = pedacinhos · swirl = faixas de calda/geleia (null = sem)
window.PRECO = 'R$ 10,00';
window.SABORES = {
  'oreo':            { nome: 'Oreo', titulo: 'Oreo',
                       desc: 'Creme de baunilha — vai 3 bolachas Oreo inteiras',
                       fill: '#f6f1ea', fill2: '#e4dcd2', dot: '#1d1714', swirl: null },
  'maracuja':        { nome: 'Maracujá', titulo: 'Maracujá',
                       desc: 'Creme de maracujá azedinho com Nutella',
                       fill: '#fff1a8', fill2: '#ffcc2e', dot: '#3a2608', swirl: '#5a2a12' },
  'maracuja-geleia': { nome: 'Maracujá c/ Geleia', titulo: 'Maracujá com Geleia de Maracujá',
                       desc: 'Base de maracujá com geleia de maracujá caseira',
                       fill: '#ffe680', fill2: '#ffb300', dot: '#3a2608', swirl: '#ff8a00' },
  'ninho-nutella':   { nome: 'Ninho c/ Nutella', titulo: 'Ninho com Nutella',
                       desc: 'Base de Leite Ninho com recheio de Nutella',
                       fill: '#fff8ec', fill2: '#f6e6cc', dot: null, swirl: '#5a2a12' },
  'pudim':           { nome: 'Pudim', titulo: 'Pudim',
                       desc: 'Creme de pudim de leite condensado com calda de caramelo',
                       fill: '#ffecb8', fill2: '#f3c162', dot: null, swirl: '#b0601a' },
  'stikadinho':      { nome: 'Stikadinho', titulo: 'Stikadinho',
                       desc: 'Creme de morango com recheio de chocolate meio amargo',
                       fill: '#ffd0df', fill2: '#f58aab', dot: '#3b1a0c', swirl: null },
  'kinder':          { nome: 'Kinder Bueno c/ Nutella', titulo: 'Kinder Bueno com Nutella',
                       desc: 'Base de Kinder Bueno com Nutella, recheio de Nutella e casquinha por fora e por dentro',
                       fill: '#f3e3c8', fill2: '#d6b080', dot: '#c88d52', swirl: '#5a2a12' },
  'ninho-morango':   { nome: 'Ninho c/ Geleia de Morango', titulo: 'Ninho com Geleia de Morango',
                       desc: 'Base de Ninho com geleia de morango caseira',
                       fill: '#fff8ec', fill2: '#fde3ea', dot: null, swirl: '#e0284f' },
  'caipirinha':      { nome: 'Caipirinha', titulo: 'Caipirinha', mais18: true,
                       desc: 'Base de suco de limão com vodka',
                       fill: '#eeffd6', fill2: '#b9e86e', dot: '#4f9a22', swirl: null },
};
window.ORDEM = ['oreo', 'maracuja', 'maracuja-geleia', 'ninho-nutella', 'pudim', 'stikadinho', 'kinder', 'ninho-morango', 'caipirinha'];

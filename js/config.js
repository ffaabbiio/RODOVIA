// Distâncias em metros, tempo em segundos e velocidades em m/s.
export const PISTA = {
  faixas: 3, larguraFaixa: 3.85, acostamento: 1.15,
  trecho: 12, trechos: 29
};

// Marcos em metros, faixa de cruzeiro em km/h. Intervalos medidos na pista.
export const NIVEIS_DIFICULDADE = [
  { numero:1, inicio:0, nome:'Dia ensolarado', min:130, max:160,
    carros:5, contramao:0, troca:0, obstaculos:0, intervaloRampa:920,
    curvas:.66, relevo:.62, agressividade:.32, armados:0, nevoa:.0068 },
  { numero:2, inicio:2000, nome:'Fim de tarde', min:160, max:190,
    carros:8, contramao:0, troca:.35, obstaculos:2, intervaloRampa:510,
    curvas:.88, relevo:.83, agressividade:.65, armados:0, nevoa:.008 },
  { numero:3, inicio:5000, nome:'Pôr do sol', min:190, max:220,
    carros:11, contramao:3, troca:.45, obstaculos:3, intervaloRampa:370,
    curvas:1.12, relevo:1.18, agressividade:1.12, armados:0, nevoa:.0098 },
  { numero:4, inicio:10000, nome:'Noite', min:220, max:250,
    carros:13, contramao:4, troca:.52, obstaculos:4, intervaloRampa:305,
    curvas:1.32, relevo:1.34, agressividade:1.48, armados:.30, nevoa:.011 },
  { numero:5, inicio:20000, nome:'Modo brutal', min:250, max:350, inicioMaxima:35000,
    carros:16, contramao:6, troca:.62, obstaculos:5, intervaloRampa:240,
    curvas:1.58, relevo:1.54, agressividade:2, armados:.60, nevoa:.018 }
];

export function nivelEm(metros) {
  for (let i=NIVEIS_DIFICULDADE.length-1;i>0;i--) {
    if (metros>=NIVEIS_DIFICULDADE[i].inicio) return NIVEIS_DIFICULDADE[i];
  }
  return NIVEIS_DIFICULDADE[0];
}

export function proximoMarco(nivel) {
  return NIVEIS_DIFICULDADE[nivel.numero]?.inicio ?? nivel.inicioMaxima;
}

export function velocidadeBase(metros) {
  const nivel = nivelEm(metros);
  const progresso = (metros-nivel.inicio)/(proximoMarco(nivel)-nivel.inicio);
  return (nivel.min+(nivel.max-nivel.min)*Math.min(1,progresso))/3.6;
}

export const RAMPA = { tamanho:7.5, altura:1.12, largura:3, gravidade:24 };
export const FISICA = {
  inicial: velocidadeBase(0), maxima: NIVEIS_DIFICULDADE.at(-1).max / 3.6, aceleracao: 10, integridade:3,
  lateral: 10.5, resposta: 12, inclinacao: 0.58,
  ataque: 0.46, protecao: 1.1,
  retornoQueda: 2.2, invencibilidade: 2, danoRaspao: .25, creditoCarro: 2.5
};

// Ordem das motos padrão dos pilotos. Todas estão disponíveis no menu.
// O terceiro campo ajusta a inclinação do tronco em graus.
export const MOTOS = [
  ['street', 'esportiva'], ['bros', 'motocross'], ['chopper', 'chopper'],
  ['Titan 160', 'urbana'], ['crf450', 'motocross'], ['cruiser', 'chopper', -6],
  ['king', 'urbana'], ['mota', 'esportiva'], ['Moto-Cruiser', 'chopper', 5],
  ['vespa', 'vespa'], ['Police', 'urbana', -4], ['rx115', 'urbana'],
  ['shuriken', 'esportiva', 5], ['sport', 'urbana'], ['apocaliptica', 'chopper', -12],
  ['velha', 'urbana'], ['dt', 'motocross'], ['ossada', 'chopper', -5], ['ya-1', 'urbana'],
  ['Honda Biz', 'urbana'], ['Patinete', 'patinete']
].map(([nome,categoria,ajusteTronco=0]) => ({
  nome, categoria, ajusteTronco, arquivo:'./Motos/Preparadas/'+nome+'.glb'
}));

// O identificador também permite abrir a corrida com ?piloto=fabio&moto=street.
export const FAMILIA = [
  ['Antonio', 130, 0xff192b, .55, 1.00],
  ['Artur', 185, 0x00d5ff, .68, 1.01],
  ['Caetano', 110, 0xffbb08, .82, 1.02],
  ['Claudia', 165, 0x8b52ff, .45,  .98],
  ['Daniel', 178, 0x33e844, .57, 1.03],
  ['Fabio', 178, 0xff4fa7, .74,  .99],
  ['Heloisa', 170, 0x2855ff, .67, 1.01],
  ['Isabela', 158, 0xff650e, .81, 1.00],
  ['Joaquim', 145, 0x07e7ae, .49, 1.02],
  ['Livia', 155, 0xe9ef12, .76,  .97],
  ['Manu', 160, 0x901039, .87, 1.01],
  ['Marcos', 176, 0x18a0bd, .56, 1.03],
  ['Marilia', 157, 0xc343ff, .71, 1.02],
  ['Maristela', 155, 0xeff7ff, .60,  .98],
  ['Patricia', 157, 0xb7f333, .88, 1.00],
  ['Pedro', 167, 0x283353, .58, 1.03],
  ['Rodrigo', 177, 0xff8368, .64,  .99],
  ['Sidnei', 165, 0x76ff12, .76, 1.02],
  ['Theo', 139, 0x38c9a8, .72, 1.00],
  ['Valentina', 139, 0xfa59f2, .62, 1.02],
  ['Yasmin', 142, 0xff902b, .80, .99],
  ['Ivo', 175, 0x2495ed, .69, 1.01],
  ['Marlene', 170, 0xdb4082, .73, 1.00],
  ['Carlinda', 167, 0x9c54cc, .65, 1.00]
].map(([nome,alturaCm,corMoto,agressividade,velocidade],i) => ({
  id:nome.toLowerCase(), nome, alturaCm, audioQueda:'./assets/sons/gritos/'+nome+'.mp3', arquivoGlb:'./assets/personagens/'+nome+'.glb?v=24',
  corMoto, agressividade, velocidade, moto:MOTOS[i%MOTOS.length]
}));

export const PERSONAGEM_PADRAO = FAMILIA[0];
export const LIMITE_TRILHO = PISTA.larguraFaixa*PISTA.faixas/2 + PISTA.acostamento - .54;

// Alcance lateral em metros e força relativa para o empurrão dos rivais.
export const COMBATE = {
  limiteMs: 200, usos: 5, intervaloColeta: 330, variacaoColeta: 60,
  soco: { duracao: .3, alcance: .86, forca: 1 },
  chute: { duracao: .51, alcance: 1.29, forca: 1.85 }
};
export const ARMAS = {
  // Dano de equilíbrio separado do impulso. Três acertos vencem 100 pontos.
  bastao: { nome: 'Bastão de Beisebol', alcance: 1.91, forca: 2.35, dano: 35, cor: 0xffbc55 },
  cabra: { nome: 'Pé de Cabra', alcance: 1.81, forca: 2.6, dano: 36, cor: 0xff4833 },
  chave: { nome: 'Chave Inglesa', alcance: 1.76, forca: 3.1, dano: 38, cor: 0xb4eaff },
  caibro: { nome: 'Caibro de Madeira', alcance: 2.03, forca: 2.1, dano: 34, cor: 0xe69954 }
};

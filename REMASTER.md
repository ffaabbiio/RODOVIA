# Rodovia Brutal Família · Relatório da Remasterização NextGen e Atualização de Realismo

[Créditos e licenças](CREDITOS.md) · [Histórico de modificações](Modificações.txt)

## Resumo da Entrega

O **Rodovia Brutal Família** (`GITHUB/RODOVIA/`) reúne a remasterização gráfica NextGen (**pilotos v2 High-Poly 40k/2K + 15k/1K**) e a atualização completa de **realismo, física, combate, rodovia de 4 faixas, boosters, trânsito inteligente, asfalto seco/molhado com poças e Modo Gore opcional (OFF por padrão)**.

- **Pasta de publicação (GitHub Pages)**: `GITHUB/RODOVIA/` (**163 arquivos**, **64,52 MB**, 0 arquivos `.fbx`).
- **Projeto completo (workspace)**: **280 arquivos**, **323,62 MB** (inclui FBXs originais, backup `_backup_original/`, scripts Blender em `ferramentas/` e capturas em `comparacao/`).
- **Preservados integralmente**: `.nojekyll`, `js/placar.js` (`?aba=Familia`), `assets/rodovia-brutal.svg`, 24 integrantes da `FAMILIA` (com alturas individuais), 21 `MOTOS` (incl. `Honda Biz` e `Patinete`), chaves de áudio/gráficos/clima/recorde exclusivas da família.
- **Projetos de referência intactos**: `F:\chatgpt\Rodovia Brutal Familia` e `F:\chatgpt\rodovia brutal nextgen` não foram modificados. Nenhum `git push` foi executado.

> **Nota sobre identidade**: o arquivo original do projeto recebido trazia `<title>Rodovia Brutal</title>` e `assets/rodovia-brutal.svg`, que foram mantidos intactos. A chave exclusiva do Modo Gore é `rodoviaMortal.gore`.

## Atualização de Realismo, Física, Combate e Jogabilidade (`?v=50`)

1. **Novos controles de combate (`js/controles.js`, `js/main.js`)**
   - Adicionados `Comma` (`,`) e botão esquerdo do mouse (esquerda), `Period` (`.`) e botão direito do mouse (direita).
   - Toque rápido executa soco; segurar ~200 ms executa chute; armado executa o golpe da arma.
   - `Z`/`X` preservados; `contextmenu` bloqueado apenas durante a corrida; limpeza de estado no `blur`/pausa/`mouseup`.
2. **Modo Gore opcional — regra especial da família (`OFF` por padrão)**
   - Chave `localStorage`: `rodoviaMortal.gore`.
   - Sem chave, com valor inválido ou com `localStorage` indisponível, inicia obrigatoriamente em **`OFF`**.
   - Só ativa quando o jogador escolhe explicitamente **`ON`** no menu de pausa (`#gorePausa`).
   - Em `OFF`: ragdoll normal, sem sangue, sem manchas, sem respingos, sem desmembramento e todos os personagens inteiros.
   - Desligar durante a partida limpa imediatamente efeitos ativos, roupas e restaura os membros.
3. **Desmembramento progressivo e colisões secundárias (`js/ragdoll.js`)**
   - Somente com Gore `ON` e nunca diretamente por golpes de combate.
   - Faixas por velocidade relativa: `<120 km/h` (nenhum), `120–160` (1 junta; 85% em guard-rail), `160–210` (2), `210–260` (3, incl. cabeça), `>260` ou frontal na contramão ≥120 km/h (3–5, incl. cabeça).
   - Colisões secundárias (`Math.abs(getImpactVelocityAlongNormal()) > 14 m/s`), filtrando laterais/teto dos carros (`Math.abs(ni.z) < 0.707`), 2 colisores reutilizáveis de carros por ragdoll, máximo de 3 ragdolls simultâneos e remoção adiada no `postStep`.
4. **24 pacotes de membros realistas (`assets/membros/*.glb`, `5,34 MB`)**
   - Gerados no Blender 5.3 por `ferramentas/membros.py`: 9 partes por personagem (`Head`, `Arm`, `ForeArm`, `UpLeg`, `Leg` esquerdo/direito), texturas 256 px, `Specular IOR Level = 0.5`, tampas `Corte` nas extremidades e UV/cores originais preservados.
   - Marcelo Robô e Mussi não fazem parte da lista `FAMILIA` (24 integrantes), portanto `corpo.robo = false` e a regra de cabeça raspada do Mussi não foi aplicada a outros familiares.
5. **Efeitos de sangue arcade e manchas em roupas (`js/efeitos.js`, `js/personagem.js`)**
   - Pool de 120 gotas `InstancedMesh`, 35 manchas no asfalto e sobreposição CSS `#respingos` nas bordas.
   - Roupas dos pilotos próximos (raio 3,5 m) recebem manchas via shader (`prepararRoupa`), limpas no reinício ou ao desligar o Gore.
6. **Combate realista (`js/personagem.js`, `js/armas.js`)**
   - Removidos todos os rastros/arcos coloridos de golpes (`criarRastro()`).
   - Nova animação lateral de chute (elevação de quadril até `25,5 cm × proporção`, perna de apoio na pedaleira, desativado no `Patinete` em pé).
   - Novos modelos 3D das armas (bastão torneado, pé de cabra curvo/bifurcado, chave inglesa forjada ajustável, caibro com veios de madeira), empunhadura corrigida e animação horizontal sobre o guidão com inércia para armas pesadas.
7. **Rodovia de 4 faixas bidirecional e trânsito inteligente (`js/config.js`, `js/estrada.js`, `js/transito.js`, `js/carros.js`)**
   - 2 faixas no sentido correto + 2 na contramão desde o Nível 1 (`3,85 m` por faixa, `15,4 m` totais), linha dupla amarela contínua, tracejadas brancas e bordas contínuas.
   - Carros detectam rampas a 100 m, ligam seta, trocam de faixa aos 60 m se livre ou freiam formando fila (9 m) e liberam em sequência sem atravessar rampas.
8. **Boosters e balanceamento (`js/bonus.js`, `js/moto.js`, `js/ui.js`)**
   - Velocidade (+35%, 5 s), Colete (3 golpes), Reparo (+1 integridade, máx. 3, limite de **2 por nível** — 1 por metade, cessa após 35 km), Capacete (protege 1 colisão forte + 1,6 s de imunidade, **mutuamente exclusivo** com Colete), Adrenalina (+50% dano/força, 8 s).
   - Indicadores compactos no HUD (`#poderes`, `#avisoBonus`).
9. **Asfalto seco sem reflexos e poças dinâmicas (`js/materiais.js`, `js/posprocessamento.js`)**
   - Pista seca com rugosidade alta `[0.79, 0.99]` e SSR desligado em todas as qualidades (zero reflexo de veículos no seco).
   - Na chuva: escurecimento gradual, poças orgânicas procedurais alinhadas à estrada com reflexos do céu e veículos conforme qualidade, e secagem progressiva ao parar.
10. **Áudio sem erros 404 (`js/audio.js`)**
    - Registro `mp3Disponiveis = new Set([])` evita requisições a MP3s inexistentes (0 HTTP 404 no console), mantendo fallback sintetizado e chaves da família.

## Remasterização v2 dos 24 Personagens Familiares (Mantida)

- **HD (`assets/pilotos/`, `18,45 MB`)**: ~39.480 triângulos, textura JPEG **2048 × 2048 (2K)**, Draco (`texcoord 14 bits`), proteção de 100% das costuras UV + contraste do atlas 4K.
- **LOD (`assets/pilotos/lod/`, `7,56 MB`)**: 15.039–28.282 triângulos, textura JPEG **1024 × 1024 (1K)**, Draco.
- **Membros (`assets/membros/`, `5,34 MB`)**: 24 arquivos de **209,0 KB a 263,0 KB** cada (9 partes por personagem).
- **Distâncias HD (`detalhe(d)`)**: Baixo (LOD), Médio (11 m), Alto (24 m), Ultra (38 m).

| Personagem | HD (2K) | LOD (1K) | Membros (9 pçs) | Ossos |
|---|---:|---:|---:|---:|
| Antonio | 39.480 tris (692 KB) | 15.040 tris (280 KB) | 229,1 KB | 33 |
| Artur | 39.480 tris (802 KB) | 15.040 tris (303 KB) | 231,3 KB | 33 |
| Caetano | 39.480 tris (713 KB) | 15.040 tris (284 KB) | 225,7 KB | 65 |
| Carlinda | 39.480 tris (967 KB) | 15.040 tris (360 KB) | 235,9 KB | 33 |
| Claudia | 39.480 tris (704 KB) | 15.492 tris (332 KB) | 212,3 KB | 41 |
| Daniel | 39.479 tris (727 KB) | 15.039 tris (287 KB) | 221,6 KB | 41 |
| Fabio | 39.480 tris (869 KB) | 15.040 tris (333 KB) | 234,7 KB | 41 |
| Heloisa | 39.480 tris (733 KB) | 15.040 tris (311 KB) | 229,1 KB | 65 |
| Isabela | 39.479 tris (805 KB) | 15.039 tris (313 KB) | 217,1 KB | 65 |
| Ivo | 39.480 tris (786 KB) | 15.040 tris (303 KB) | 218,9 KB | 41 |
| Joaquim | 39.479 tris (689 KB) | 15.039 tris (272 KB) | 223,7 KB | 41 |
| Livia | 39.480 tris (779 KB) | 15.040 tris (337 KB) | 241,5 KB | 65 |
| Manu | 39.480 tris (880 KB) | 17.764 tris (405 KB) | 240,1 KB | 41 |
| Marcos | 39.479 tris (747 KB) | 15.039 tris (289 KB) | 215,4 KB | 41 |
| Marilia | 39.480 tris (959 KB) | 28.282 tris (489 KB) | 263,0 KB | 65 |
| Maristela | 39.479 tris (817 KB) | 21.595 tris (416 KB) | 248,9 KB | 41 |
| Marlene | 39.480 tris (769 KB) | 15.040 tris (300 KB) | 215,7 KB | 41 |
| Patricia | 39.480 tris (880 KB) | 15.040 tris (338 KB) | 232,9 KB | 33 |
| Pedro | 39.480 tris (750 KB) | 15.040 tris (302 KB) | 229,7 KB | 65 |
| Rodrigo | 39.480 tris (822 KB) | 15.040 tris (307 KB) | 218,9 KB | 41 |
| Sidnei | 39.480 tris (680 KB) | 15.040 tris (271 KB) | 214,8 KB | 41 |
| Theo | 39.479 tris (850 KB) | 15.039 tris (327 KB) | 230,7 KB | 41 |
| Valentina | 39.479 tris (686 KB) | 15.039 tris (276 KB) | 225,7 KB | 41 |
| Yasmin | 39.480 tris (787 KB) | 15.040 tris (311 KB) | 209,0 KB | 41 |

## Testes Realizados e Desempenho Medido

Ambiente: Google Chrome Headless (WebGL 2.0, ANGLE D3D11, **NVIDIA GeForce RTX 3080 Ti**), janela **1280 × 720**, durante corrida ativa com os novos sistemas (`?v=50`):

| Perfil | FPS médio medido |
|---|---:|
| Baixo | **120,1 FPS** |
| Médio | **120,3 FPS** |
| Alto | **120,5 FPS** |
| Ultra | **110,9 FPS** |

- `node --check` em todos os **29 módulos JS**: **0 erros de sintaxe**.
- Console JS: **0 erros** | Exceções: **0** | HTTP 404/erros: **0** | Falhas de rede: **0** | `gl.getError()`: **0**.
- Garagem: ciclo completo dos **24 pilotos + 21 motos** com **0 falhas**.
- Placar online (`?aba=Familia`): **10 registros carregados** sem enviar pontuações fictícias.
- Modo Gore: validado `OFF` com `localStorage` limpo, `OFF` após reload com valor inválido (`INVALID_XYZ`), `ON` persistente após reload quando ativado voluntariamente, acidente 220 km/h intacto sem sangue em `OFF`, desmembramento + sangue + manchas em roupas + respingos em `ON`, e limpeza imediata ao desligar durante a partida.
- Controles: `Comma`, `Period`, mouse esquerdo/direito, `contextmenu` prevenido na corrida e chute lateral desarmado validados visualmente (`comparacao/atualizacao/chute_limpo.png`).
- Clima & pista: 4 faixas bidirecionais, asfalto seco sem reflexos de veículos, chuva com poças orgânicas refletindo veículos/motos/céu e transição para Nível 2 verificados visualmente (`comparacao/atualizacao/`).

## Limitações Técnicas e Testes Pendentes

- Os valores de FPS acima foram medidos em PC gamer com RTX 3080 Ti; **ainda requerem testes físicos**: celulares Android (básico, intermediário e topo de linha), iPhone/iPad (Safari iOS), PCs com vídeo integrado, controles Touch reais e gamepads físicos.
- O aviso benigno ANGLE D3D11 (`warning X3595` no loop SSR de `posprocessamento.js`) permanece igual ao projeto de referência NextGen e não gera erro WebGL (`NO_ERROR`).

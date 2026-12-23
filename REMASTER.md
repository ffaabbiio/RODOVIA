# Rodovia Brutal Família · Relatório da Remasterização NextGen (v2 High-Poly Pilotos)

[Créditos e licenças](CREDITOS.md) · [Histórico de modificações](Modificações.txt)

## Resumo da Entrega

O **Rodovia Brutal Família** (`GITHUB/RODOVIA/`) foi remasterizado com o motor gráfico PBR, clima dinâmico, carros modernos, cenário procedural, estúdio 3D, guard-rails finitos (78 cm), pós-processamento HDR e personagens familiares reconstruídos em alta definição (**~39.480 triângulos + texturas 2K** no HD e **~15.040+ triângulos + texturas 1K** no LOD), preservando integralmente os rostos, roupas, estampas, listras e funcionalidades exclusivas da versão familiar.

- **Pasta de publicação (GitHub Pages)**: `GITHUB/RODOVIA/` (136 arquivos, **62,02 MB**, 0 arquivos `.fbx`).
- **Projeto completo (workspace)**: **243 arquivos**, **324,75 MB** (inclui FBXs originais, backup `_backup_original/` e capturas comparativas em `comparacao/`).
- **Backup de segurança**: `_backup_original/` criado antes das modificações. Os projetos originais em `F:\chatgpt\Rodovia Brutal Familia` e `F:\chatgpt\rodovia brutal nextgen` não foram alterados.

## Remasterização v2 dos 24 Personagens Familiares (Atenção Especial a Roupas e Rostos)

Na revisão v2, o pipeline de simplificação no Blender 5.3 foi reconstruído para preservar simultaneamente **roupas, estampas/listras e rostos**:
1. **Proteção de 100% das costuras UV (`seams_from_islands` peso `1.0`)**: impede qualquer colapso de arestas entre ilhas UV distintas (eliminando deformações em camisas listradas como a do Flamengo do Artur, golas, mangas, bermudas, meias e armações de óculos).
2. **Proteção automática por contraste de textura**: analisa gradientes RGB do atlas 4K original em cada aresta da malha, protegendo transições de listras, escudos, logotipos, estampas florais, olhos, sobrancelhas e lábios mesmo em superfícies planas.
3. **Distribuição equilibrada entre rosto/mãos e vestuário** + correção do `Specular IOR Level` (`0.5` em vez do `2.0` exportado pelo FBX, eliminando brilho plástico na pele e tecido) + filtragem anisotrópica adaptativa (`2x` a `16x`).

- **Modelo HD (`assets/pilotos/`)**: **~39.480 triângulos**, textura JPEG **2048 × 2048 (2K, q=92)**, Draco (`texcoord_quantization=14`).
- **Modelo LOD (`assets/pilotos/lod/`)**: **15.039 a 28.282 triângulos** (respeitando todas as costuras UV de vestidos/cabelos complexos), textura JPEG **1024 × 1024 (1K, q=88)**, Draco.
- **Distâncias de detalhamento HD (`detalhe(d)`)**: Baixo (LOD 15k/1K), Médio (HD até **11 m**), Alto (HD até **24 m**), Ultra (HD até **38 m**), com histerese de +2 m e 100% de compatibilidade óssea confirmada nos 24 pares.

| Personagem | Triângulos Orig. | HD (2K · 2048 px) | Tam. HD | LOD (1K · 1024 px) | Tam. LOD | Ossos | Compat. HD/LOD |
|---|---:|---:|---:|---:|---:|---:|---|
| Antonio | 301.298 | 39.480 | 692 KB | 15.040 | 280 KB | 33 | OK |
| Artur | 228.172 | 39.480 | 802 KB | 15.040 | 303 KB | 33 | OK |
| Caetano | 287.936 | 39.480 | 713 KB | 15.040 | 284 KB | 65 | OK |
| Carlinda | 262.326 | 39.480 | 967 KB | 15.040 | 360 KB | 33 | OK |
| Claudia | 348.444 | 39.480 | 704 KB | 15.492 | 332 KB | 41 | OK |
| Daniel | 264.633 | 39.479 | 727 KB | 15.039 | 287 KB | 41 | OK |
| Fabio | 330.650 | 39.480 | 869 KB | 15.040 | 333 KB | 41 | OK |
| Heloisa | 277.454 | 39.480 | 733 KB | 15.040 | 311 KB | 65 | OK |
| Isabela | 267.237 | 39.479 | 805 KB | 15.039 | 313 KB | 65 | OK |
| Ivo | 278.742 | 39.480 | 786 KB | 15.040 | 303 KB | 41 | OK |
| Joaquim | 266.791 | 39.479 | 689 KB | 15.039 | 272 KB | 41 | OK |
| Livia | 309.354 | 39.480 | 779 KB | 15.040 | 337 KB | 65 | OK |
| Manu | 378.982 | 39.480 | 880 KB | 17.764 | 405 KB | 41 | OK |
| Marcos | 320.413 | 39.479 | 747 KB | 15.039 | 289 KB | 41 | OK |
| Marilia | 378.313 | 39.480 | 959 KB | 28.282 | 489 KB | 65 | OK |
| Maristela | 378.445 | 39.479 | 817 KB | 21.595 | 416 KB | 41 | OK |
| Marlene | 257.166 | 39.480 | 769 KB | 15.040 | 300 KB | 41 | OK |
| Patricia | 243.030 | 39.480 | 880 KB | 15.040 | 338 KB | 33 | OK |
| Pedro | 274.538 | 39.480 | 750 KB | 15.040 | 302 KB | 65 | OK |
| Rodrigo | 246.872 | 39.480 | 822 KB | 15.040 | 307 KB | 41 | OK |
| Sidnei | 292.044 | 39.480 | 680 KB | 15.040 | 271 KB | 41 | OK |
| Theo | 349.437 | 39.479 | 850 KB | 15.039 | 327 KB | 41 | OK |
| Valentina | 287.961 | 39.479 | 686 KB | 15.039 | 276 KB | 41 | OK |
| Yasmin | 301.822 | 39.480 | 787 KB | 15.040 | 311 KB | 41 | OK |

## Medições de Desempenho (com Pilotos v2 High-Poly 40k/2K + 15k/1K)

Ambiente medido: Google Chrome (WebGL 2.0, ANGLE D3D11, **NVIDIA GeForce RTX 3080 Ti**), janela **1280 × 720**, durante corrida ativa com os 24 pilotos carregados.

| Perfil | Resolução interna | FPS médio | P95 do quadro | Heap JS |
|---|---:|---:|---:|---:|
| Baixo | 1222 × 687 | **118,2** | 8,4 ms | 252,6 MB |
| Médio | 1280 × 720 | **120,1** | 8,4 ms | 239,6 MB |
| Alto | 1280 × 720 | **120,0** | 8,4 ms | 237,8 MB |
| Ultra | 1280 × 720 | **120,0** | 8,4 ms | 256,7 MB |

- `gl.getError()`: **0 (NO_ERROR)** | Erros JS: **0** | 24 pilotos + 21 motos validados com **0 falhas**.

## Limitações Técnicas e Testes Pendentes

- Ainda precisam de teste em hardware físico: celulares Android (básico, intermediário e topo de linha), iPhone/iPad (Safari iOS), PCs com vídeo integrado e gamepads físicos.

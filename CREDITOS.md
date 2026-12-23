# Rodovia Brutal Família · Recursos visuais e créditos

## Poly Haven (CC0 1.0)

Os arquivos abaixo são distribuídos localmente sob [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), conforme a [licença da Poly Haven](https://polyhaven.com/license). Cada página identifica os criadores do recurso.

| Recurso | Uso no jogo | Caminho |
|---|---|---|
| [Kloofendal 48d Partly Cloudy Pure Sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) | Céu e reflexos diurnos | `assets/hdri/kloofendal_48d_partly_cloudy_puresky.hdr` |
| [Qwantani Dusk 2 Pure Sky](https://polyhaven.com/a/qwantani_dusk_2_puresky) | Entardecer e abertura | `assets/hdri/qwantani_dusk_2_puresky.hdr` |
| [Dikhololo Night](https://polyhaven.com/a/dikhololo_night) | Noite e neblina | `assets/hdri/dikhololo_night.hdr` |
| [Studio Small 08](https://polyhaven.com/a/studio_small_08) | Reflexos da garagem | `assets/hdri/studio_small_08.hdr` |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) | Albedo 2K, normal OpenGL e mapa combinado AO/Roughness/Metallic 1K | `assets/texturas/asfalto/{Diffuse,nor_gl,arm}.jpg` |
| [Aerial Grass Rock](https://polyhaven.com/a/aerial_grass_rock) | Solo lateral 1K | `assets/texturas/vegetacao/aerial_grass_rock.jpg` |

## Bibliotecas e conteúdo original

- [Three.js r170 e exemplos](https://github.com/mrdoob/three.js/blob/r170/LICENSE) (MIT): inclui `RGBELoader`, `GLTFLoader`, `DRACOLoader`, `SkeletonUtils`, `BufferGeometryUtils`, `CSM`, `SMAAPass`, `FXAAShader` e `Pass`.
- [Draco](https://github.com/google/draco/blob/main/LICENSE) (Apache 2.0) e [cannon-es](https://github.com/pmndrs/cannon-es/blob/master/LICENSE) (MIT), carregados via CDN.
- [Blender 5.3](https://www.blender.org/) (GPL): utilizado exclusivamente em tempo de preparação para gerar as malhas otimizadas HD (`assets/pilotos/`) e LOD (`assets/pilotos/lod/`) dos 24 personagens familiares com compressão Draco.
- Todos os 24 personagens familiares, nomes, estaturas, associações com motos, 21 veículos (incluindo Honda Biz e Patinete), logotipo `rodovia-brutal.svg`, regras de placar familiar e áudio pertencem ao projeto original **Rodovia Brutal Família**. A licença CC0 aplica-se exclusivamente aos recursos da tabela Poly Haven acima.
- Os módulos de motor gráfico PBR, clima dinâmico, carros, entorno, estúdio, sombras, partículas, defensas e pós-processamento foram adaptados a partir do projeto de referência **Rodovia Brutal NextGen** do próprio autor.

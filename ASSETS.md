# CodeOren artwork

The built-in ImageGen tool produced the raster artwork. Images were compressed into WebP. The source contact sheet was cropped into four separate project concepts. The mobile sculpture uses a lighter derivative at public/art/sculpture-mobile.webp.

| Asset | Prompt |
| --- | --- |
| `public/art/sculpture.webp` | Landscape 3:2 product photography. Single monumental open C-shaped typographic ring sculpture formed from five machined nested orange ribbon shells folded in three dimensions, with a large clean open central hole. Gap near two o’clock, glossy folded flanges, orange powder-coated aluminum and vermilion enamel with dark inner grooves. Three-quarter frontal view, rotated slightly clockwise, complete object. Electric Tangerine softbox lighting from upper left, rich shadows and tactile metal. Midnight studio backdrop and subtle contact shadow. No text or logos. |
| `public/art/vipani.webp`, `public/art/mama.webp`, `public/art/build.webp`, `public/art/oxa.webp` | Editorial photo contact sheet with four equal landscape panels and no gutters. Top left dark green tabletop with oranges, a pear and leafy produce. Top right warm dusty peach catalogue composition with an oatmeal baby romper and a wooden stacking toy. Bottom left monochrome brutalist concrete floors and scaffolding. Bottom right ultramarine dusk, silver logistics tractor trailer viewed from a low angle with directional motion. Realistic, sharply composed, no logos or lettering. |

The Three.js geometry, the KM monogram, and brand SVGs were authored in code.



## Horizon edition

The ten-second silent mountain video and poster in public/film use an original AI-generated landscape with procedurally animated fog, light, sparks and meteors. The animation renderer in scripts/horizon.cpp takes a 1600 by 900 RGB24 base frame on stdin and outputs 240 RGB24 frames to stdout. Playback is 24 fps. The site uses the finished MP4 directly.

The eight-second silent citrus campaign is illustrative. Its frames come from scripts/reel.mjs using the produce image. The Instagram and Meta concepts do not represent a real campaign.
## Recording-based edition
The stills in public/stories were cropped from the supplied CodeOren screen recording. For higher resolution, replace these files with your corresponding source photographs. The WhatsApp shortcut is enabled by PUBLIC_WHATSAPP_NUMBER (country code and digits only). Keep webhook secrets server-side.

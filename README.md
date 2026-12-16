# Soso & Lala · Flyers 3D e vídeos

Flyers 3D e vídeos para os stories de uma marca de geladinho gourmet, com o cardápio gerado a partir de um único arquivo de dados.

**[▶ Ver a galeria](https://dgduarte7.github.io/flyer-soso-lala/)**

![Flyer](flyer-marca.png)

## O que foi feito
- **A marca**: flyer em PNG + vídeo em MP4 (`flyer-marca.html`)
- **Sabores**: flyer em PNG + vídeo em MP4 (`flyer-sabores.html`)
- **Tá calor? (verão)**: flyer em PNG + vídeo em MP4 (`flyer-verao.html`)
- **Cardápio em vídeo (24 s)**: flyer em PNG + vídeo em MP4 (`video-cardapio.html`)

Visual: rosa pastel, calda de chocolate escorrendo e saquinhos de geladinho desenhados só com CSS (sem imagens). Tudo no formato dos stories do Instagram (1080×1920).

## Como funciona
1. Cada flyer é uma **página HTML + CSS** com efeitos 3D (perspectiva, extrusão do texto, sombras e brilho).
2. A mesma página vira vídeo ao abrir com `?video` na URL, que liga as animações.
3. O script **`video-render/render.js`** (Node.js + Puppeteer) abre a página num Chrome sem janela e:
   - tira uma captura para gerar o **PNG**;
   - ou "congela" a animação em cada um dos 30 quadros por segundo e manda as capturas para
     `encoder.html`, que codifica em **H.264 com a API WebCodecs** e monta o **MP4** com `mp4-muxer`.

Assim o vídeo sai sem engasgos e **sem precisar do ffmpeg**.

## Estrutura
```
flyer-marca.html              apresentação da marca
flyer-sabores.html            grade com os 9 sabores
flyer-verao.html              campanha de verão
video-cardapio.html           vídeo de 24 s, um sabor a cada 2 s
sabores.js                    DADOS: nomes, cores e preço dos sabores
soso.css + soso.js            visual, saquinhos em CSS e modo vídeo
anim.css                      animações (ligadas com ?video na URL)
video-render/render.js        gera PNG e MP4 (comentado)
video-render/encoder.html     codificador H.264 que roda no Chrome
index.html                    galeria publicada no GitHub Pages
```

## Como gerar de novo
Requisitos: Node.js e Google Chrome instalados.
```bash
cd video-render && npm install && cd ..
node video-render/render.js png flyer-marca.html flyer-marca.png
node video-render/render.js video "video-cardapio.html?video" video-cardapio-stories.mp4 24
```

## Tecnologias
HTML5 · CSS3 (3D transforms, animações) · JavaScript · Node.js · Puppeteer · WebCodecs · mp4-muxer

---
Trabalho feito para um negócio local de Porto Alegre. Feito por **Douglas Duarte** · [Outros projetos](https://github.com/Dgduarte7)

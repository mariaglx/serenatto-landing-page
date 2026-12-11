# Serenatto — landing page com Bootstrap e modo noturno

Landing page de um café e bistrô fictício, responsiva e com modo noturno, feita com Bootstrap 5 e um pouco de JavaScript.

> Projeto desenvolvido em maio de 2026, durante os cursos de Bootstrap da Alura.

**Veja funcionando:** https://mariaglx.github.io/serenatto-landing-page/

| Desktop | Celular |
| --- | --- |
| ![Página no desktop](docs/desktop.png) | ![Página no celular](docs/mobile.png) |

## Funcionalidades

- Modo noturno que troca o tema do Bootstrap (`data-bs-theme`) com um botão.
- Modal dinâmico: um único modal recebe título, imagem e texto do card clicado, pelos atributos `data-*`.
- Offcanvas dinâmico, que segue a mesma ideia do modal.
- Perguntas frequentes em accordion.
- Menu fixo no topo que se adapta ao tamanho da tela.

## Tecnologias

- HTML e CSS.
- Bootstrap 5: navbar, offcanvas, modal e accordion.
- JavaScript puro para o modo noturno e para preencher o modal e o offcanvas.

## Como rodar

Basta abrir o `index.html` no navegador. Os estilos e scripts do Bootstrap vêm de CDN, então é preciso estar com internet.

## O que pratiquei

- Reaproveitar um componente para vários conteúdos usando os eventos do Bootstrap (`show.bs.modal`) e atributos `data-*`.
- Trabalhar com temas de cor no Bootstrap 5.3.

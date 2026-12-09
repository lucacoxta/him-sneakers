# HIM! Sneakers

Loja virtual fictícia de sneakers inspirada na cultura urbana. Tem catálogo com filtro e ordenação, página de produto com galeria e escolha de tamanho, e carrinho que fica salvo no navegador. Tudo em HTML, CSS e JavaScript puro, sem framework.

> **Projeto final da disciplina de Programação Web Front-end**, do curso de Engenharia de Software da UTFPR Cornélio Procópio. A HIM! não é uma loja real e nenhuma compra é feita.

**[Visitar site ↗](https://lucacoxta.github.io/him-sneakers/)**

![Página inicial da loja HIM! Sneakers](docs/preview.jpg)

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Vitrine com destaque, faixa animada de marcas e catálogo com filtro por marca e ordenação por preço ou nome |
| `produto.html?id=...` | Página de produto gerada por JavaScript: galeria, tamanhos, parcelamento e produtos relacionados |
| `videos.html` | Vídeos dos modelos, que tocam só quando aparecem na tela |
| `historia.html` | A história da marca |
| `trabalhe-conosco.html` | Áreas e formulário de candidatura |
| `quem-somos.html` | Canais de contato e formulário |

## Funcionalidades

- **Catálogo dinâmico:** os produtos ficam em `js/produtos.js` e as páginas são montadas a partir desses dados
- **Filtro e ordenação:** por marca e por preço ou nome, sem recarregar a página
- **Página de produto única:** um só arquivo HTML serve todos os tênis, lendo o `id` da URL
- **Carrinho lateral:** adicionar, mudar quantidade e remover itens, com total calculado e dados salvos no `localStorage`
- **Validação de formulários** e avisos rápidos (toast) com `aria-live`
- **Desempenho:** os GIFs de 77 MB viraram vídeos MP4 de cerca de 3 MB, e as imagens foram recortadas e otimizadas
- **Responsivo e acessível:** menu compacto no celular, foco visível, textos alternativos e respeito ao modo de movimento reduzido

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, variáveis CSS, animações)
- JavaScript (DOM, `localStorage`, `IntersectionObserver`, `URLSearchParams`)
- GitHub Pages

## Estrutura

```
index.html, produto.html ...   páginas
style.css                      estilos
js/produtos.js                 catálogo de produtos
js/app.js                      menu, catálogo, produto, carrinho e formulários
img/produtos/                  fotos dos tênis
img/videos/                    vídeos e capas
```

## Como rodar

```bash
git clone https://github.com/lucacoxta/him-sneakers.git
```

Depois, abra o `index.html` no navegador.

## Créditos

As fotos dos tênis e os vídeos são de terceiros e foram usados apenas como referência visual neste projeto de estudo. As marcas citadas pertencem aos seus donos.

## Autor

**Lucas da Costa Ferreira**
[Portfólio](https://lucacoxta.github.io) · [LinkedIn](https://www.linkedin.com/in/lucasdacostaferreira/)

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).

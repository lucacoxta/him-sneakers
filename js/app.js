// HIM! Sneakers · Lucas da Costa Ferreira
// Loja fictícia: catálogo, página de produto e carrinho salvos no navegador.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const porId = (id) => PRODUTOS.find((p) => p.id === id);

document.documentElement.classList.add("js");
let io; // observador das animações (criado sob demanda)

/* ---------- Menu ---------- */
const toggle = $(".menu-toggle");
const nav = $("#menu");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));

const header = $(".header");
const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Aviso rápido (toast) ---------- */
const toast = $("#toast");
let toastTimer;
function avisar(msg) {
  toast.textContent = msg;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2600);
}

/* ---------- Carrinho ---------- */
const CHAVE = "him-carrinho";
let carrinho = [];
try { carrinho = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { carrinho = []; }
carrinho = carrinho.filter((i) => porId(i.id));

const drawer = $("#carrinho");
const salvar = () => { localStorage.setItem(CHAVE, JSON.stringify(carrinho)); renderCarrinho(); };

function adicionar(id, tamanho) {
  const item = carrinho.find((i) => i.id === id && i.tamanho === tamanho);
  if (item) item.qtd += 1; else carrinho.push({ id, tamanho, qtd: 1 });
  salvar();
  avisar(`${porId(id).nome} (${tamanho}) foi para o carrinho`);
}

function renderCarrinho() {
  const total = carrinho.reduce((s, i) => s + porId(i.id).preco * i.qtd, 0);
  const qtd = carrinho.reduce((s, i) => s + i.qtd, 0);
  $$("[data-cart-count]").forEach((el) => { el.textContent = qtd; el.hidden = qtd === 0; });
  $("#carrinho-total").textContent = brl(total);
  $("#carrinho-finalizar").disabled = qtd === 0;
  const lista = $("#carrinho-lista");
  if (!carrinho.length) {
    lista.innerHTML = `<li class="cart__empty"><p>Seu carrinho está vazio.</p><a href="index.html#catalogo" class="btn btn--dark">Ver tênis</a></li>`;
    return;
  }
  lista.innerHTML = carrinho.map((i, n) => {
    const p = porId(i.id);
    return `<li class="cart__item">
      <a href="produto.html?id=${p.id}" class="cart__img"><img src="${p.img}" alt=""></a>
      <div class="cart__info">
        <a href="produto.html?id=${p.id}"><strong>${p.nome}</strong></a>
        <span>Tamanho ${i.tamanho}</span>
        <div class="qty" aria-label="Quantidade">
          <button type="button" data-qtd="${n}" data-d="-1" aria-label="Diminuir">−</button>
          <span>${i.qtd}</span>
          <button type="button" data-qtd="${n}" data-d="1" aria-label="Aumentar">+</button>
        </div>
      </div>
      <div class="cart__side">
        <strong>${brl(p.preco * i.qtd)}</strong>
        <button type="button" class="link" data-remover="${n}">Remover</button>
      </div>
    </li>`;
  }).join("");
}

const abrirCarrinho = (open) => {
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("no-scroll", open);
  if (open) $(".cart__close").focus();
};
$$("[data-open-cart]").forEach((b) => b.addEventListener("click", () => abrirCarrinho(true)));
$$("[data-close-cart]").forEach((b) => b.addEventListener("click", () => abrirCarrinho(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { abrirCarrinho(false); setMenu(false); } });

$("#carrinho-lista").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.remover !== undefined) carrinho.splice(+b.dataset.remover, 1);
  if (b.dataset.qtd !== undefined) {
    const item = carrinho[+b.dataset.qtd];
    item.qtd += +b.dataset.d;
    if (item.qtd < 1) carrinho.splice(+b.dataset.qtd, 1);
  }
  salvar();
});

$("#carrinho-finalizar").addEventListener("click", () => {
  $("#carrinho-aviso").hidden = false;
});
renderCarrinho();

/* ---------- Card de produto ---------- */
const card = (p) => `
  <article class="card reveal">
    <a href="produto.html?id=${p.id}" class="card__link">
      <div class="card__img">
        ${p.tag ? `<span class="badge">${p.tag}</span>` : ""}
        <img src="${p.img}" alt="${p.nome}" loading="lazy">
      </div>
      <div class="card__body">
        <span class="card__brand">${p.marca}</span>
        <h3>${p.nome}</h3>
        <p class="card__price">${brl(p.preco)}</p>
        <p class="card__parcela">ou 10x de ${brl(p.preco / 10)} sem juros</p>
      </div>
    </a>
  </article>`;

/* ---------- Catálogo (página inicial) ---------- */
const grade = $("#grade");
if (grade) {
  let marca = "Todas";
  const ordem = $("#ordem");
  const filtros = $("#filtros");
  const marcas = ["Todas", ...new Set(PRODUTOS.map((p) => p.marca))];
  filtros.innerHTML = marcas.map((m) => `<button type="button" class="chip${m === marca ? " is-active" : ""}" aria-pressed="${m === marca}">${m}</button>`).join("");

  const render = () => {
    let lista = PRODUTOS.filter((p) => marca === "Todas" || p.marca === marca);
    if (ordem.value === "menor") lista = [...lista].sort((a, b) => a.preco - b.preco);
    if (ordem.value === "maior") lista = [...lista].sort((a, b) => b.preco - a.preco);
    if (ordem.value === "nome") lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
    grade.innerHTML = lista.map(card).join("");
    $("#contagem").textContent = `${lista.length} ${lista.length === 1 ? "modelo" : "modelos"}`;
    observar();
  };
  filtros.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    marca = b.textContent;
    $$(".chip", filtros).forEach((c) => { c.classList.toggle("is-active", c === b); c.setAttribute("aria-pressed", String(c === b)); });
    render();
  });
  ordem.addEventListener("change", render);
  render();
}

/* ---------- Página de produto ---------- */
const pagProduto = $("#produto");
if (pagProduto) {
  const id = new URLSearchParams(location.search).get("id");
  const p = porId(id) || PRODUTOS[0];
  document.title = `${p.nome} | HIM! Sneakers`;
  $("#migalha").textContent = p.nome;
  const fotos = p.galeria || [p.img];
  let tamanho = null;
  const tamanhos = [37, 38, 39, 40, 41, 42, 43, 44];

  pagProduto.innerHTML = `
    <div class="gallery">
      <div class="gallery__main"><img id="foto" src="${fotos[0]}" alt="${p.nome}"></div>
      ${fotos.length > 1 ? `<div class="gallery__thumbs">${fotos.map((f, i) => `<button type="button" class="${i === 0 ? "is-active" : ""}" data-foto="${f}" aria-label="Ver foto ${i + 1}"><img src="${f}" alt=""></button>`).join("")}</div>` : ""}
    </div>
    <div class="buy">
      <span class="card__brand">${p.marca}</span>
      <h1>${p.nome}</h1>
      <p class="buy__price">${brl(p.preco)}</p>
      <p class="buy__parcela">ou 10x de ${brl(p.preco / 10)} sem juros</p>
      <p class="buy__desc">${p.descricao}</p>
      <dl class="buy__specs"><div><dt>Cor</dt><dd>${p.cor}</dd></div><div><dt>Marca</dt><dd>${p.marca}</dd></div></dl>
      <fieldset class="sizes">
        <legend>Tamanho <span id="tam-msg"></span></legend>
        <div>${tamanhos.map((t) => `<button type="button" class="size" data-t="${t}" aria-pressed="false">${t}</button>`).join("")}</div>
      </fieldset>
      <button type="button" class="btn btn--dark btn--full" id="comprar">Adicionar ao carrinho</button>
      <ul class="perks">
        <li><i class="fa-solid fa-truck-fast"></i> Frete grátis acima de R$ 499</li>
        <li><i class="fa-solid fa-rotate-left"></i> Primeira troca grátis em até 30 dias</li>
        <li><i class="fa-solid fa-shield-halved"></i> Produto original com nota fiscal</li>
      </ul>
    </div>`;

  pagProduto.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-foto]");
    if (thumb) {
      $("#foto").src = thumb.dataset.foto;
      $$("[data-foto]").forEach((b) => b.classList.toggle("is-active", b === thumb));
    }
    const s = e.target.closest(".size");
    if (s) {
      tamanho = s.dataset.t;
      $$(".size").forEach((b) => { b.classList.toggle("is-active", b === s); b.setAttribute("aria-pressed", String(b === s)); });
      $("#tam-msg").textContent = "";
    }
  });
  $("#comprar").addEventListener("click", () => {
    if (!tamanho) { $("#tam-msg").textContent = "· escolha um tamanho"; $(".sizes").classList.add("shake"); setTimeout(() => $(".sizes").classList.remove("shake"), 400); return; }
    adicionar(p.id, tamanho);
    abrirCarrinho(true);
  });

  $("#relacionados").innerHTML = PRODUTOS.filter((x) => x.id !== p.id)
    .sort((a, b) => (b.marca === p.marca) - (a.marca === p.marca)).slice(0, 4).map(card).join("");
}

/* ---------- Formulários de contato (simulados) ---------- */
$$("form[data-simulado]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const v = f.value.trim() !== "" && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.setAttribute("aria-invalid", String(!v));
      if (!v) ok = false;
    });
    const nota = $(".form__note", form);
    if (!ok) { nota.textContent = "Preencha os campos destacados."; nota.classList.add("is-error"); return; }
    form.reset();
    nota.classList.remove("is-error");
    nota.textContent = "Mensagem enviada! Como esta é uma loja fictícia, nada foi enviado de verdade.";
  });
});

/* ---------- Ano e animações ---------- */
$$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

function observar() {
  if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("is-in")); return; }
  io = io || new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  $$(".reveal:not(.is-in)").forEach((el) => io.observe(el));
}
observar();

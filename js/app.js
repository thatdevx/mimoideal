const COR_HEX = {
  "Verde Musgo": "#8A9A5B",
  Natural: "#FAF9F6",
  Preto: "#000000",
  Dourado: "#D3AF37",
  Prata: "#C0C0C0",
  Cru: "#C2B280",
  Rosê: "#E0BFB8",
  Cinza: "#808080",
  Rosa: "#FF007F",
  Vermelho: "#FF0000",
  Lilás: "#C8A2C8",
  Lilas: "#C8A2C8",
  Bege: "#E8DFC6",
  Amarelo: "#F5D76E",
  Branco: "#FFFFFF",
};

const corHex = (n) => COR_HEX[n] || "#ccc";
const precisaBorda = (n) => ["Branco", "Natural", "Prata"].includes(n);
const fmt = (v) => "R$ " + v.toFixed(2).replace(".", ",");

let carrinho = [];
let catAtual = "Todos";
const corCard = {},
  tamCard = {},
  modeloCard = {};

let bsToast;
document.addEventListener("DOMContentLoaded", () => {
  bsToast = new bootstrap.Toast(document.getElementById("mainToast"));
  renderProdutos(PRODUTOS);
  atualizarCarrinhoUI();
  ["encWhats", "cartWhats"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("input", function () {
      let v = this.value.replace(/\D/g, "").substring(0, 11);
      if (v.length > 6)
        v =
          "(" +
          v.substring(0, 2) +
          ") " +
          v.substring(2, 7) +
          "-" +
          v.substring(7);
      else if (v.length > 2)
        v = "(" + v.substring(0, 2) + ") " + v.substring(2);
      this.value = v;
    });
  });
});

function toast(msg) {
  document.getElementById("toastBody").textContent = msg;
  bootstrap.Toast.getOrCreateInstance(
    document.getElementById("mainToast"),
  ).show();
}

function renderProdutos(lista) {
  const grid = document.getElementById("productGrid");
  if (!lista.length) {
    grid.innerHTML =
      '<div class="col-12 text-center py-5 text-muted">Nenhum produto encontrado.</div>';
    return;
  }
  grid.innerHTML = lista
    .map((p) => {
      const qtyTotal = carrinho
        .filter((c) => c.id === p.id)
        .reduce((s, c) => s + c.qty, 0);
      const noCarrinho = qtyTotal > 0;
      return `
      <div class="col-6 col-md-4 col-xl-3">
        <article class="card product-card border border-areia shadow-none h-100" aria-label="${p.nome}">

          <div class="product-img-wrap">
            <img src="${p.imagem}" alt="${p.nome} – crochê artesanal" loading="lazy">
          </div>

          <div class="card-body p-2 d-flex flex-column gap-1">
            <h3 class="product-nome mb-0">${p.nome}</h3>
            <p class="text-muted mb-0" style="font-size:.66rem;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${p.descricao}</p>

            <div>
              <div class="text-muted mb-1" style="font-size:.6rem;">Cor: <span id="cl-${p.id}">—</span></div>
              <div class="d-flex flex-wrap gap-1" id="cs-${p.id}">
                ${p.cores
                  .map(
                    (n) => `
                  <div class="cor-swatch${precisaBorda(n) ? " borda" : ""}" title="${n}"
                    style="background:${corHex(n)};"
                    onclick="selecionarCorCard(${p.id},'${n}',this)"
                    role="radio" aria-label="Cor ${n}" tabindex="0"></div>`,
                  )
                  .join("")}
              </div>
            </div>

            ${
              p.tamanhos.length
                ? `
            <div>
              <div class="text-muted mb-1" style="font-size:.6rem;">Tamanho: <span id="tl-${p.id}">—</span></div>
              <div class="d-flex flex-wrap gap-1" id="ts-${p.id}">
                ${p.tamanhos
                  .map(
                    (t) => `
                  <div class="tam-chip" onclick="selecionarTamCard(${p.id},'${t}',this)">${t}</div>`,
                  )
                  .join("")}
              </div>
            </div>`
                : ""
            }

            ${
              p.modelos
                ? `
            <div>
              <div class="text-muted mb-1" style="font-size:.6rem;">Modelo: <span id="ml-${p.id}">—</span></div>
              <div class="d-flex flex-wrap gap-1" id="ms-${p.id}">
                ${p.modelos
                  .map(
                    (m) => `
                  <div class="tam-chip" onclick="selecionarModeloCard(${p.id},'${m}',this)">${m}</div>`,
                  )
                  .join("")}
              </div>
            </div>`
                : ""
            }

            <div class="product-preco mt-auto pt-1">${fmt(p.preco)}</div>
          </div>

          <div class="card-footer bg-white border-0 p-2 pt-0" id="cf-${p.id}">
            ${
              noCarrinho
                ? `<div class="qty-row show" id="qr-${p.id}">
                   <button class="qty-btn" onclick="qtdDireta(${p.id},-1)">−</button>
                   <span class="fw-semibold text-center" id="qn-${p.id}" style="min-width:22px;">${qtyTotal}</span>
                   <button class="qty-btn" onclick="qtdDireta(${p.id},1)">+</button>
                 </div>`
                : `<button class="btn btn-mimo w-100 py-1" style="font-size:.78rem;" id="ba-${p.id}" onclick="adicionarRapido(${p.id})">+ Adicionar</button>`
            }
          </div>
        </article>
      </div>`;
    })
    .join("");
}

function selecionarCorCard(id, nome, el) {
  corCard[id] = nome;
  const lbl = document.getElementById("cl-" + id);
  if (lbl) lbl.textContent = nome;
  document
    .querySelectorAll(`#cs-${id} .cor-swatch`)
    .forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
}
function selecionarTamCard(id, tam, el) {
  tamCard[id] = tam;
  const lbl = document.getElementById("tl-" + id);
  if (lbl) lbl.textContent = tam;
  document
    .querySelectorAll(`#ts-${id} .tam-chip`)
    .forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
}
function selecionarModeloCard(id, modelo, el) {
  modeloCard[id] = modelo;
  const lbl = document.getElementById("ml-" + id);
  if (lbl) lbl.textContent = modelo;
  document
    .querySelectorAll(`#ms-${id} .tam-chip`)
    .forEach((s) => s.classList.remove("active"));
  el.classList.add("active");
}

function adicionarRapido(id) {
  const p = PRODUTOS.find((x) => x.id === id);
  if (!corCard[id]) {
    toast("Escolha uma cor antes de adicionar");
    return;
  }
  if (p.tamanhos.length && !tamCard[id]) {
    toast("Escolha um tamanho antes de adicionar");
    return;
  }
  if (p.modelos && !modeloCard[id]) {
    toast("Escolha um modelo antes de adicionar");
    return;
  }
  adicionarAoCarrinho(
    p,
    corCard[id],
    tamCard[id] || "—",
    modeloCard[id] || null,
    1,
  );
}

function filtrarProdutos() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  let lista =
    catAtual === "Todos"
      ? PRODUTOS
      : PRODUTOS.filter((p) => p.categoria === catAtual);
  if (q)
    lista = lista.filter(
      (p) =>
        p.nome.toLowerCase().includes(q) ||
        p.descricao.toLowerCase().includes(q),
    );
  renderProdutos(lista);
}

function setCategoria(btn, cat) {
  document.querySelectorAll(".btn-cat").forEach((b) => {
    b.classList.remove("active");
    b.setAttribute("aria-pressed", "false");
  });
  btn.classList.add("active");
  btn.setAttribute("aria-pressed", "true");
  catAtual = cat;
  document.getElementById("sectionTitle").textContent =
    cat === "Todos" ? "Todos os Produtos" : cat;
  document.getElementById("searchInput").value = "";
  filtrarProdutos();
}

function qtdDireta(id, delta) {
  const item = carrinho.find((c) => c.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  if (item.qty === 0) carrinho = carrinho.filter((c) => c.id !== id);
  atualizarRodapeCard(
    id,
    carrinho.filter((c) => c.id === id).reduce((s, c) => s + c.qty, 0),
  );
  atualizarCarrinhoUI();
}

function atualizarRodapeCard(id, total) {
  const cf = document.getElementById("cf-" + id);
  if (!cf) return;
  if (total > 0) {
    cf.innerHTML = `<div class="qty-row show" id="qr-${id}">
        <button class="qty-btn" onclick="qtdDireta(${id},-1)">−</button>
        <span class="fw-semibold text-center" id="qn-${id}" style="min-width:22px;">${total}</span>
        <button class="qty-btn" onclick="qtdDireta(${id},1)">+</button>
      </div>`;
  } else {
    cf.innerHTML = `<button class="btn btn-mimo w-100 py-1" style="font-size:.78rem;" id="ba-${id}" onclick="adicionarRapido(${id})">+ Adicionar</button>`;
  }
}

function adicionarAoCarrinho(produto, cor, tamanho, modelo, qty = 1) {
  const key = `${produto.id}-${cor}-${tamanho}-${modelo || ""}`;
  const existe = carrinho.find((c) => c.key === key);
  if (existe) {
    existe.qty += qty;
  } else {
    carrinho.push({
      key,
      id: produto.id,
      nome: produto.nome,
      imagem: produto.imagem,
      preco: produto.preco,
      qty,
      cor,
      tamanho,
      modelo,
    });
  }
  atualizarRodapeCard(
    produto.id,
    carrinho.filter((c) => c.id === produto.id).reduce((s, c) => s + c.qty, 0),
  );
  atualizarCarrinhoUI();
  toast("✓ Adicionado ao carrinho!");
}

function mudarQtdCarrinho(key, delta) {
  const item = carrinho.find((c) => c.key === key);
  if (!item) return;
  const id = item.id;
  item.qty = Math.max(0, item.qty + delta);
  if (item.qty === 0) carrinho = carrinho.filter((c) => c.key !== key);
  atualizarRodapeCard(
    id,
    carrinho.filter((c) => c.id === id).reduce((s, c) => s + c.qty, 0),
  );
  atualizarCarrinhoUI();
}

function atualizarCarrinhoUI() {
  const totalQty = carrinho.reduce((s, c) => s + c.qty, 0);
  const subtotal = carrinho.reduce((s, c) => s + c.preco * c.qty, 0);
  const has = totalQty > 0;

  document.getElementById("cartBadge").textContent = totalQty;
  document.getElementById("cartCountBadge").textContent = totalQty;
  document.getElementById("floatingBar").classList.toggle("show", has);
  document.getElementById("fbBadge").textContent = totalQty;
  document.getElementById("fbSub").textContent =
    totalQty + (totalQty === 1 ? " item" : " itens");
  document.getElementById("fbTotal").textContent = fmt(subtotal);
  document.getElementById("summarySubtotal").textContent = fmt(subtotal);
  document.getElementById("summaryTotal").textContent = fmt(subtotal);
  document.getElementById("checkoutTotal").textContent = fmt(subtotal);

  document.getElementById("cartItemsList").innerHTML = carrinho
    .map(
      (ci) => `
      <div class="d-flex gap-2 py-2 border-bottom border-areia">
        <div class="cart-item-img">
          <img src="${ci.imagem}" alt="${ci.nome}">
        </div>
        <div class="flex-grow-1 min-width-0">
          <div class="fw-semibold text-gray19" style="font-size:.78rem;line-height:1.3;">${ci.nome}</div>
          <div class="text-muted" style="font-size:.67rem;">
            Cor: ${ci.cor}${ci.tamanho !== "—" ? " · Tam: " + ci.tamanho : ""}${ci.modelo ? " · " + ci.modelo : ""}
          </div>
          <div class="fw-bold text-deer" style="font-size:.8rem;">${fmt(ci.preco * ci.qty)}</div>
          <div class="d-flex align-items-center gap-2 mt-1">
            <button class="ciq-btn" onclick="mudarQtdCarrinho('${ci.key}',-1)">−</button>
            <span style="font-size:.78rem;font-weight:600;min-width:18px;text-align:center;">${ci.qty}</span>
            <button class="ciq-btn" onclick="mudarQtdCarrinho('${ci.key}',1)">+</button>
          </div>
        </div>
        <button class="btn btn-sm p-0 text-muted align-self-start" style="font-size:.78rem;"
          onclick="mudarQtdCarrinho('${ci.key}',-999)">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>`,
    )
    .join("");

  document.getElementById("emptyCart").classList.toggle("d-none", has);
  document.getElementById("cartContent").classList.toggle("d-none", !has);
}

function irParaConfirmar() {
  if (!document.getElementById("cartNome").value.trim()) {
    toast("Informe seu nome para continuar");
    return;
  }
  const subtotal = carrinho.reduce((s, c) => s + c.preco * c.qty, 0);
  document.getElementById("confirmItems").innerHTML =
    carrinho
      .map(
        (c) => `
        <div class="d-flex justify-content-between py-1 text-gray19" style="font-size:.78rem;border-bottom:1px dashed var(--areia);">
          <span>${c.nome} x${c.qty}${c.modelo ? " (" + c.modelo + ")" : ""} — ${c.cor}${c.tamanho !== "—" ? ", " + c.tamanho : ""}</span>
          <span class="fw-semibold">${fmt(c.preco * c.qty)}</span>
        </div>`,
      )
      .join("") +
    `<div class="d-flex justify-content-between pt-2 fw-bold text-gray19" style="font-family:'Playfair Display',serif;">
           <span>Total</span><span>${fmt(subtotal)}</span>
         </div>`;
  document.getElementById("cartMainView").classList.add("d-none");
  document.getElementById("confirmView").classList.remove("d-none");
  document.getElementById("confirmView").classList.add("d-flex");
}

function voltarCarrinho() {
  document.getElementById("confirmView").classList.add("d-none");
  document.getElementById("confirmView").classList.remove("d-flex");
  document.getElementById("cartMainView").classList.remove("d-none");
}

function montarMsgWA() {
  const nome = document.getElementById("cartNome").value.trim();
  const whats = document.getElementById("cartWhats").value.trim();
  const total = carrinho.reduce((s, c) => s + c.preco * c.qty, 0);
  let msg = `🧶 *Novo Pedido – Mimo Ideal*\n\n👤 *Cliente:* ${nome}\n`;
  if (whats) msg += `📱 *WhatsApp:* ${whats}\n`;
  msg += `\n*Itens:*\n`;
  carrinho.forEach((c) => {
    msg += `• ${c.nome} x${c.qty}`;
    if (c.modelo) msg += ` (${c.modelo})`;
    msg += ` | Cor: ${c.cor}`;
    if (c.tamanho !== "—") msg += ` | Tam: ${c.tamanho}`;
    msg += ` → ${fmt(c.preco * c.qty)}\n`;
  });
  msg += `\n💰 *Total: ${fmt(total)}*\n\nObrigada! 🌿`;
  return msg;
}

function enviarWA() {
  window.open(
    "https://wa.me/5521999999999?text=" + encodeURIComponent(montarMsgWA()),
    "_blank",
  );
}
function copiarPedido() {
  navigator.clipboard
    .writeText(montarMsgWA())
    .then(() => toast("📋 Mensagem copiada!"));
}


// Limpa o formulário quando o usuário volta da página do Formspree
window.addEventListener("pageshow", () => {
  document.getElementById("encomendasForm").reset();
});

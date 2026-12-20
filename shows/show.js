// 軌跡 詳細ページ共通：画像のライトボックス
// 拡大したい要素に data-lb="グループ名"（同じグループ内で前後移動）、
// 拡大画像を別にしたいときは data-src、キャプションは data-cap を付ける。
(function(){
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lb]"));
  if (!items.length) return;

  var box = document.createElement("div");
  box.className = "lb";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML =
    '<img alt="">' +
    '<div class="cap"></div>' +
    '<button class="close" type="button" aria-label="閉じる">✕</button>' +
    '<button class="prev" type="button" aria-label="前の画像">‹</button>' +
    '<button class="next" type="button" aria-label="次の画像">›</button>';
  document.body.appendChild(box);

  var img = box.querySelector("img"), cap = box.querySelector(".cap");
  var group = [], idx = 0;

  function srcOf(el){ return el.getAttribute("data-src") || el.getAttribute("src"); }
  function show(){
    var el = group[idx];
    img.src = srcOf(el);
    img.alt = el.getAttribute("alt") || el.getAttribute("data-cap") || "";
    cap.textContent = el.getAttribute("data-cap") || el.getAttribute("alt") || "";
    var multi = group.length > 1;
    box.querySelector(".prev").style.display = multi ? "" : "none";
    box.querySelector(".next").style.display = multi ? "" : "none";
  }
  function open(el){
    var g = el.getAttribute("data-lb");
    group = items.filter(function(x){ return x.getAttribute("data-lb") === g; });
    idx = group.indexOf(el);
    show();
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close(){
    box.classList.remove("open");
    document.body.style.overflow = "";
  }
  function step(d){ idx = (idx + d + group.length) % group.length; show(); }

  items.forEach(function(el){
    el.addEventListener("click", function(e){ e.preventDefault(); open(el); });
  });
  box.querySelector(".close").addEventListener("click", close);
  box.querySelector(".prev").addEventListener("click", function(){ step(-1); });
  box.querySelector(".next").addEventListener("click", function(){ step(1); });
  box.addEventListener("click", function(e){ if (e.target === box) close(); });
  document.addEventListener("keydown", function(e){
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();

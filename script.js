var MENU = [
  {id:"pastor", name:"Taco al pastor", desc:"Del trompo, con piña, cebolla y cilantro en tortilla de maíz.", price:25, img:"assets/taco-pastor.webp", alt:"Trompo de carne al pastor junto al fuego", badge:"El de la casa"},
  {id:"asada", name:"Taco de asada", desc:"Carne asada al carbón, cebolla, cilantro y salsa roja.", price:35, img:"assets/taco-asada.webp", alt:"Tacos de carne asada con salsa roja y limón", badge:""},
  {id:"quesadilla", name:"Quesadilla de queso", desc:"Tortilla de harina dorada con queso fundido que se estira.", price:65, img:"assets/quesadilla.jpg", alt:"Quesadilla dorada con queso fundido estirándose", badge:""},
  {id:"jamaica", name:"Agua de jamaica", desc:"Bien fría, hecha en casa. Vaso grande de medio litro.", price:35, img:"assets/agua-jamaica.webp", alt:"Vaso de agua fresca de jamaica con hielo", badge:"Para el picante"}
];
var EXTRAS = [
  {id:"suadero", name:"Taco de suadero", desc:"Suavecito, con cebolla y cilantro.", price:30},
  {id:"campechano", name:"Taco campechano", desc:"Pastor con asada y queso gratinado.", price:45},
  {id:"gringa", name:"Gringa al pastor", desc:"Tortilla de harina grande, pastor y mucho queso.", price:85},
  {id:"horchata", name:"Agua de horchata", desc:"Cremosa, con canela. Vaso de medio litro.", price:35}
];
var ALL = MENU.concat(EXTRAS);
var qty = {};
ALL.forEach(function(i){ qty[i.id] = 0; });

function stepper(id){
  return '<div class="stepper">' +
    '<button type="button" data-act="minus" data-id="'+id+'" aria-label="Quitar uno">−</button>' +
    '<span class="qty" id="qty-'+id+'">0</span>' +
    '<button type="button" class="plus" data-act="plus" data-id="'+id+'" aria-label="Agregar uno">+</button>' +
  '</div>';
}
document.getElementById("cards").innerHTML = MENU.map(function(i){
  return '<article class="card"><div class="ph">' +
    (i.badge ? '<span class="badge">'+i.badge+'</span>' : '') +
    '<img src="'+i.img+'" alt="'+i.alt+'" loading="lazy">' +
    '<span class="price">$'+i.price+'</span></div>' +
    '<div class="body"><h3>'+i.name+'</h3><p>'+i.desc+'</p>' + stepper(i.id) + '</div></article>';
}).join("");
document.getElementById("extras").innerHTML = EXTRAS.map(function(i){
  return '<div class="row"><div class="info"><h3>'+i.name+'</h3><p>'+i.desc+'</p></div>' +
    '<span class="p">$'+i.price+'</span>' + stepper(i.id) + '</div>';
}).join("");

function money(n){ return "$" + n.toLocaleString("es-MX"); }
function render(){
  var total = 0, count = 0, names = [];
  ALL.forEach(function(i){
    document.getElementById("qty-"+i.id).textContent = qty[i.id];
    if (qty[i.id] > 0){ total += qty[i.id]*i.price; count += qty[i.id]; names.push(qty[i.id]+" × "+i.name); }
  });
  document.getElementById("order-items").textContent = names.length ? names.join(" · ") : "Tu pedido está vacío";
  document.getElementById("order-total").textContent = money(total);
  document.getElementById("order-count").textContent = count ? "· " + count + (count===1 ? " pieza" : " piezas") : "· agrega algo rico 🌮";
  document.getElementById("copy-order").disabled = count === 0;
  return {total:total, names:names};
}
document.addEventListener("click", function(e){
  var b = e.target.closest("button[data-act]");
  if (!b) return;
  var id = b.getAttribute("data-id");
  qty[id] = Math.max(0, qty[id] + (b.getAttribute("data-act")==="plus" ? 1 : -1));
  render();
});

var toastTimer;
function toast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 3200);
}
document.getElementById("copy-order").addEventListener("click", function(){
  var r = render();
  var text = "Hola, quiero pedir en Taquería El Trompo de Oro:\n" +
    r.names.map(function(n){ return "• " + n; }).join("\n") +
    "\nTotal: " + money(r.total);
  function done(){ toast("Pedido copiado ✓ Pégalo en WhatsApp y envíalo"); }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); }
    catch(e){ toast(text); }
    ta.remove();
  }
});

/* abierto ahora según horario de ejemplo */
(function(){
  var now = new Date(), h = now.getHours(), d = now.getDay(); /* 0 dom … 6 sáb */
  var open = false;
  if (d === 0) open = h >= 16 && h < 23;
  else if (d === 5 || d === 6) open = h >= 17 || h < 2;
  else open = h >= 17;
  var el = document.getElementById("open-now");
  el.textContent = open ? "● Abierto ahora" : "○ Cerrado por ahora";
  if (!open) el.style.color = "var(--red)";
})();
render();

/* ORGANIC PINK — EDIT THESE TWO SETTINGS BEFORE PUBLISHING */
const STORE_CONFIG = {
  whatsappNumber: "8801830720790", // Replace with your WhatsApp number, country code included, no + or spaces.
  bkashNumber: "01830720790"       // Replace with your bKash number. Shared after order confirmation.
};

/* Product prices are intentionally "Price on request" until you enter your real selling prices.
   Replace null with a number (example: 1250) only after confirming your current price. */
const PRODUCTS = [
  {id:1,brand:"ANUA",name:"Niacinamide + TXA Serum",category:"serum",price:null,tag:"SKINCARE FAVORITE",desc:"A targeted serum for a more even-looking skin tone.",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80"},
  {id:2,brand:"COSRX",name:"Advanced Snail Peptide Eye Cream",category:"moisturizer",price:null,tag:"DAILY CARE",desc:"A gentle eye-care step for your daily routine.",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80"},
  {id:3,brand:"SKIN1004",name:"Madagascar Centella Sun Serum",category:"sun-care",price:null,tag:"SUN CARE",desc:"A lightweight sun-care option for daytime routines.",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80"},
  {id:4,brand:"AXIS-Y",name:"Dark Spot Correcting Glow Serum",category:"serum",price:null,tag:"GLOW ROUTINE",desc:"A serum step for a healthy-looking glow.",image:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80"},
  {id:5,brand:"PURITO",name:"Gentle Cleanser",category:"cleanser",price:null,tag:"GENTLE CLEANSE",desc:"A simple cleansing step for your skincare routine.",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80"},
  {id:6,brand:"ANUA",name:"Heartleaf Cleansing Foam",category:"cleanser",price:null,tag:"EVERYDAY ESSENTIAL",desc:"A refreshing cleanser for an everyday routine.",image:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
let activeFilter = "all";
const $ = id => document.getElementById(id);
const money = value => value == null ? "Price on request" : "৳" + Number(value).toLocaleString("en-BD");
function renderProducts(){
  const term = $("searchInput").value.trim().toLowerCase();
  const list = PRODUCTS.filter(p => (activeFilter==="all" || p.category===activeFilter) && `${p.brand} ${p.name} ${p.desc}`.toLowerCase().includes(term));
  $("productGrid").innerHTML = list.length ? list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><span class="product-brand">${p.brand}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="price-line">${money(p.price)}</div></div></article>`).join("") : `<p class="empty-cart">No products found. Try another search.</p>`;
}
function renderCart(){
  const count=cart.reduce((n,i)=>n+i.qty,0);
  $("cartCount").textContent=count; $("drawerCount").textContent=`(${count})`;
  $("cartItems").innerHTML=cart.length?cart.map(i=>`<div class="cart-row"><img src="${i.image}" alt=""><div><strong>${i.name}</strong><small>${i.brand} · ${money(i.price)}</small><div class="qty-controls"><button data-dec="${i.id}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-inc="${i.id}" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${i.id}" aria-label="Remove item">×</button></div>`).join(""):`<p class="empty-cart">Your bag is waiting for a little pink magic ♡</p>`;
  $("checkoutSummary").innerHTML=cart.map(i=>`${i.brand} — ${i.name} × ${i.qty}`).join("<br>") || "Your bag is empty.";
}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function openCart(){ $("cartDrawer").classList.add("open"); $("overlay").classList.add("show"); }
function closeCart(){ $("cartDrawer").classList.remove("open"); $("overlay").classList.remove("show"); }
$("productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=PRODUCTS.find(x=>x.id===Number(b.dataset.add));const existing=cart.find(x=>x.id===p.id);existing?existing.qty++:cart.push({...p,qty:1});renderCart();toast("Added to your bag ♡");});
$("cartItems").addEventListener("click",e=>{const id=Number((e.target.dataset.inc||e.target.dataset.dec||e.target.dataset.remove));if(!id)return;const item=cart.find(x=>x.id===id);if(e.target.dataset.inc)item.qty++;if(e.target.dataset.dec)item.qty--;if(e.target.dataset.remove||item.qty<=0)cart=cart.filter(x=>x.id!==id);renderCart();});
$("filterRow").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("searchInput").addEventListener("input",renderProducts);
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("checkoutButton").addEventListener("click",()=>{if(!cart.length){toast("Your bag is empty.");return;}closeCart();$("checkoutSummary").innerHTML=cart.map(i=>`${i.brand} — ${i.name} × ${i.qty}`).join("<br>");$("checkoutModal").classList.add("open");$("checkoutModal").setAttribute("aria-hidden","false");});
function closeCheckout(){$("checkoutModal").classList.remove("open");$("checkoutModal").setAttribute("aria-hidden","true");}
$("closeCheckout").addEventListener("click",closeCheckout);
$("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))closeCheckout();});
$("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(!cart.length){toast("Your bag is empty.");return;}
  if(STORE_CONFIG.whatsappNumber.includes("X")){toast("Please set your WhatsApp number in script.js first.");return;}
  const data=new FormData(e.target);
  const lines=cart.map(i=>`• ${i.brand} — ${i.name} (Qty: ${i.qty})`).join("\n");
  const msg=`Hello Organic Pink! I would like to place an order.\n\n${lines}\n\nCustomer: ${data.get("name")}\nPhone: ${data.get("phone")}\nAddress: ${data.get("address")}\nNote: ${data.get("note")||"None"}\n\nPayment method: bKash only.\nPlease confirm availability, delivery charge and final amount. I will pay after receiving your confirmation.`;
  window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
$("contactWhatsApp").addEventListener("click",e=>{if(STORE_CONFIG.whatsappNumber.includes("X")){e.preventDefault();toast("Please set your WhatsApp number in script.js first.");}else $("contactWhatsApp").href=`https://wa.me/${STORE_CONFIG.whatsappNumber}`;});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
renderProducts();renderCart();

const products = [
  {game:"Carrom Pool",category:"carrom",packages:[["5 days",155],["15 days",360],["40 days",750],["120 days",2000]]},
  {game:"8 Ball Pool",category:"8ball",packages:[["5 days",220],["15 days",550],["40 days",1100],["120 days",2800]]},
  {game:"Soccer Stars",category:"other",packages:[]},
  {game:"Apps & other products",category:"other",packages:[]}
];
let cart=[];
const grid=document.getElementById("product-grid");
function renderProducts(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.category===filter).forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<span class="product-tag">DIGITAL PRODUCT</span><h3>${p.game}</h3><p>${p.packages.length?"Choose your preferred duration package.":"Ask support for availability and pricing."}</p>`;
    if(p.packages.length){
      p.packages.forEach(([duration,price])=>{
        const row=document.createElement("div");row.className="package";
        row.innerHTML=`<span>${duration}</span><strong>₹${price.toLocaleString("en-IN")}</strong>`;
        const btn=document.createElement("button");btn.textContent="Add";
        btn.addEventListener("click",()=>{cart.push({game:p.game,duration,price});renderCart();});
        row.appendChild(btn);card.appendChild(row);
      });
    }else{
      const link=document.createElement("a");link.className="outline-button";link.href="https://t.me/Chetohacks_bot";link.target="_blank";link.rel="noreferrer";link.textContent="Contact support";card.appendChild(link);
    }
    grid.appendChild(card);
  });
}
function renderCart(){
  const box=document.getElementById("cart-items");document.getElementById("cart-count").textContent=`(${cart.length})`;
  if(!cart.length)box.innerHTML='<p class="muted">Your cart is empty. Add a package to get started.</p>';
  else{box.innerHTML="";cart.forEach((item,i)=>{const row=document.createElement("div");row.className="cart-row";row.innerHTML=`<span>${item.game} · ${item.duration} — ₹${item.price.toLocaleString("en-IN")}</span>`;const remove=document.createElement("button");remove.textContent="Remove";remove.addEventListener("click",()=>{cart.splice(i,1);renderCart();});row.appendChild(remove);box.appendChild(row);});}
  const total=cart.reduce((sum,item)=>sum+item.price,0);document.getElementById("subtotal").textContent=`₹${total.toLocaleString("en-IN")}`;document.getElementById("total").textContent=`₹${total.toLocaleString("en-IN")}`;
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);}));
document.getElementById("checkout-button").addEventListener("click",()=>{
  if(!cart.length){alert("Your cart is empty. Add a package first.");return;}
  const summary=cart.map(x=>`${x.game} - ${x.duration}: ₹${x.price}`).join("\n");
  alert("Checkout preview only — no payment has been taken.\n\n"+summary+"\n\nTotal: ₹"+cart.reduce((s,x)=>s+x.price,0)+"\n\nPlease contact Telegram support to confirm your order.");
});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();

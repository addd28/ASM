// Header scroll effect
window.addEventListener('scroll', function(){
  document.querySelector('.header').classList.toggle('scrolled', window.scrollY > 50);
});

// Thumbnail switch
const mainImg = document.querySelector('.main-img');
const thumbs = document.querySelectorAll('.thumbs img');
thumbs.forEach(thumb => {
  thumb.addEventListener('click', function(){
    thumbs.forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    mainImg.src = this.src;
  });
});

// Quantity control
function changeQty(val){
  const input = document.getElementById('qty');
  let qty = parseInt(input.value) + val;
  if(qty < 1) qty = 1;
  input.value = qty;
}

// Cart
let cartCount = 0;
function addToCart(){
  const qty = parseInt(document.getElementById('qty').value);
  cartCount += qty;
  document.getElementById('cart-count-2').textContent = cartCount;
  alert(`${qty} sản phẩm đã được thêm vào giỏ hàng`);
}
function buyNow(){
  const qty = parseInt(document.getElementById('qty').value);
  alert(`Chuyển đến thanh toán với ${qty} sản phẩm...`);
}

// Lightbox placeholder
function openLightbox(){
  alert('Mở lightbox (có thể thay bằng thư viện Fancybox / Lightbox)');
}
window.addEventListener('scroll', function() {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

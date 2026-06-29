
const listProducts = document.querySelector('.list-products');


const totalPriceElement = document.querySelector('.total');

function getUnitPrice(productCard) {
  const unitPriceText = productCard.querySelector('.unit-price').textContent;
  return parseFloat(unitPriceText); // parseFloat ignore le " $" à la fin
}


function getQuantity(productCard) {
  const quantitySpan = productCard.querySelector('.quantity');
  return parseInt(quantitySpan.textContent, 10);
}
function updateTotalPrice() {

  const allProductCards = listProducts.querySelectorAll('.card');

  let total = 0;

  allProductCards.forEach((card) => {
    const unitPrice = getUnitPrice(card);
    const quantity = getQuantity(card);
    total += unitPrice * quantity;
  });

  totalPriceElement.textContent = `${total} $`;
}

listProducts.addEventListener('click', (event) => {
  const target = event.target;


  if (target.classList.contains('fa-plus-circle')) {
    const productCard = target.closest('.card');
    const quantitySpan = productCard.querySelector('.quantity');
    let quantity = getQuantity(productCard);

    quantity++;
    quantitySpan.textContent = quantity;

    updateTotalPrice();
  }

  
  if (target.classList.contains('fa-minus-circle')) {
    const productCard = target.closest('.card');
    const quantitySpan = productCard.querySelector('.quantity');
    let quantity = getQuantity(productCard);

  
    if (quantity > 0) {
      quantity--;
      quantitySpan.textContent = quantity;
    }

    updateTotalPrice();
  }

  
  if (target.classList.contains('fa-trash-alt')) {

    const productContainer = target.closest('.list-products > .card-body');

    if (productContainer) {
      productContainer.remove();
    }

    updateTotalPrice();
  }

  
  if (target.classList.contains('fa-heart')) {
    target.classList.toggle('liked');

   
    if (target.classList.contains('liked')) {
      target.style.color = 'red';
    } else {
      target.style.color = 'black';
    }
  }
});


updateTotalPrice();
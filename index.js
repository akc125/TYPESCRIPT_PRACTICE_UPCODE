let containerelement = document.querySelector(".container");

async function getAllProduct() {
    const response = await fetch('https://fakestoreapi.com/products', {
        method: 'GET'

    });
    const data = await response.json();
    return data;


}
async function listAllproduct() {
    const productListArray = await getAllProduct();
    productListArray.forEach(item => {
        containerelement.innerHTML += ` 
        <div class="product-container">
            <div class="product-card">
                <div class="product-image">
                    <img src="${item.image}" alt="">
                </div>
                <div class="product-details">
                    <h4>${item.title}</h4>
                    <p>${item.description}</p>
                </div>

                                <div> <small>${item.price}</small>
        <small>${item.category}</small>
    </div>
            <div class="product-buttons">
          <button class="btn btn-primary btn-sm">Add to Cart</button>
          <button class="btn btn-success btn-sm">Buy</button>
        </div>

            </div>


        </div>`

    });
    
     containerelement.innerHTML = content;

}

listAllproduct();
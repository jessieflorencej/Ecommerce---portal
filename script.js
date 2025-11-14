function addToCart(item) {
    let popup = document.getElementById("cart-popup");
    popup.innerText = item + " added to cart!";
    popup.style.right = "20px";

    setTimeout(() => {
        popup.style.right = "-300px";
    }, 2000);
}

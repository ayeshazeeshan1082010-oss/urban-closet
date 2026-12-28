function Cart({ cart, updateQuantity }) {
    return (
        <section className="shopping-cart">
            <h2>Shopping Cart</h2>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="cart-products">
                    {cart.map((product, index) => (
                        <div className="cart-item" key={index}>
                            <h3>{product.name}</h3>

                            <p>Price: ${product.price}</p>

                            <div className="quantity-controls">
    <button onClick={() => updateQuantity(product.name, -1)}>
        -
    </button>

    <span>{product.quantity}</span>

    <button onClick={() => updateQuantity(product.name, 1)}>
        +
    </button>
</div>

                            <p>
                                Subtotal: $
                                {product.price * product.quantity}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            <h3>
                Total: $
                {cart.reduce(
                    (total, product) =>
                        total + product.price * product.quantity,
                    0
                )}
            </h3>
        </section>
    )
}

export default Cart
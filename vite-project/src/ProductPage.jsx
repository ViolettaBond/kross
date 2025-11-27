import { useLocation } from "react-router-dom";
import "./productPage.css";

function ProductPage() {
    const { state } = useLocation();

    if (!state) {
        return <p>Нет данных — страницу нельзя открывать напрямую.</p>;
    }

    return (
        <div className="product-page">
            <div>
                <img src={state.image} className="product-big-img" />
            </div>

            <div className="product-right">
                <h1 className="product-title">{state.title}</h1>

                <div className="product-rating">
                     <span>(4 Clients Review)</span>
                </div>

                <div className="product-price">
                    <span className="price-new">${state.price}.00</span>
                    <span className="price-old">$40.00</span>
                </div>

                <p className="product-desc">
                    This model is a modern and comfortable sneaker designed for training
                    and everyday activity. Lightweight materials and durable construction
                    ensure long-term comfort.
                </p>

                <div className="product-controls">
                    <button className="qty-btn">-</button>
                    <span className="qty-value">1</span>
                    <button className="qty-btn">+</button>

                    <button className="add-cart-btn">Add To Cart</button>
                </div>

            </div>
        </div>
    );
}

export default ProductPage;

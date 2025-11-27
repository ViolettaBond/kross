import { useNavigate } from "react-router-dom";

function ProductCard(props) {
    const navigate = useNavigate();

    const openCard = () => {
        navigate("/product", {
            state: {
                image: props.image,
                title: props.title,
                price: props.price
            }
        });
    };

    return (
        <div className="productcard">
            <img src={props.image} />
            <h3>{props.title}</h3>
            <p>${props.price}</p>
            <button className="red" onClick={openCard}>Add To Cart</button>
        </div>
    );
}

export default ProductCard;

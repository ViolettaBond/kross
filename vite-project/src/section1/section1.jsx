import ProductPage from "../ProductPage.jsx";
import p1 from '../img/im1.png'
import p2 from '../img/im2.png'
import p3 from '../img/im3.png'
import p4 from '../img/im4.png'
import p5 from '../img/im5.png'
import p6 from '../img/im6.png'
import p7 from '../img/im7.png'
import p8 from '../img/im8.png'
import p9 from '../img/im9.png'
import p10 from '../img/im10.png'
import p11 from '../img/im11.png'
import p12 from '../img/im12.png'

import ProductCard from './ProductCard'
import './section1.css'

const products = [
  {id: 1, image: p1, title: "Vel vestibulum elit" +
        "tuvel euqen.", price: 25},
  {id: 2, image: p2, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 3, image: p3, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 4, image: p4, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 5, image: p5, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 6, image: p6, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 7, image: p7, title: "Vel vestibulum elit" +
        "tuvel euqen.", price: 25},
  {id: 8, image: p8, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 9, image: p9, title: "Vel vestibulum elit" +
        "tuvel euqen.", price: 25},
  {id: 10, image: p10, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 11, image: p11, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
  {id: 12, image: p12, title: "Vel vestibulum elit " +
        "tuvel euqen.", price: 25},
];

function Section1() {
  return (
      <main>
        <div className='left'>
          <div className='productsgrid'>
            {products.map(product => (
                <ProductCard
                    key={product.id}
                    image={product.image}
                    title={product.title}
                    price={product.price}
                />
            ))}
          </div>
        </div>
      </main>
  );
}

export default Section1;
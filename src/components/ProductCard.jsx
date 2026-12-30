import { useState } from "react"
import styles from "./ProductCard.module.css"

export default function ProductCard({product,handleBuyBtn}){

    const [inputVal, setInputVal] = useState(0);

    function handleInputChange(e){
        setInputVal(Math.max(0,Number(e.target.value)));
    }

    return (
        <div className={styles.productCard}>
            <img src={product.image}></img>
            <h3>{product.title}</h3>
            <p>${product.price}</p>
            <div className={styles.actions}>
                <div className={styles.qty}>
                    <button
                    onClick={(e)=>{
                        e.preventDefault();
                        setInputVal((prev)=>Math.max(prev-1,0));
                    }}
                    >-</button>
                    <input
                     type="number" min="0"
                     onChange={handleInputChange}
                     value={inputVal}
                    ></input>
                    <button
                    onClick={(e)=>{
                        e.preventDefault();
                        setInputVal(prev => prev+1);
                    }}
                    >+</button>
                </div>
                <button className={styles.buyBtn}
                onClick={
                    (e)=>{
                        e.preventDefault();
                        handleBuyBtn(product,inputVal);
                    }
                }
                >
                    Add to Cart
                </button>
            </div>
        </div>
    )
}
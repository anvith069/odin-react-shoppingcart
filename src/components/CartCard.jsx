import { useState } from "react"
import styles from "./CartCard.module.css"

export default function CartCard({product,handleCartItemChange}){
    const inputVal = product.qty;
    return (
        <div className={styles.cartCard}>
            <img src={product.image}></img>
            <div>{product.title}</div>
            <div>{product.price}</div>
            <div className={styles.actions}>
                <div>Quantity</div>
                <div className={styles.qty}>
                    <button
                    onClick={(e)=>{
                        e.preventDefault();
                        handleCartItemChange(product,inputVal-1);
                    }}
                    >-</button>
                    <div data-testid="CartCardQuantityTestId">{inputVal}</div>
                    <button
                    onClick={(e)=>{
                        e.preventDefault();
                        handleCartItemChange(product,inputVal+1);
                    }}
                    >+</button>
                </div>
                <button 
                className={styles.rmvBtn}
                onClick={(e)=>{
                        e.preventDefault();
                        handleCartItemChange(product,0);
                    }}
                >Remove</button>
            </div>
        </div>
    )
}
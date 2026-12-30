import { Link, useOutletContext } from "react-router"
import pagestyles from "./Pages.module.css"
import { useEffect, useState } from "react";
import CartCard from "./CartCard";

export default function CartPage(){
    const [shoppingList,setShoppingList,cartList,setCartList,totalPrice,loading,error] = useOutletContext();

    function handleCartItemChange(product,qty){
        if(qty === 0){
            const newArr = [...cartList.filter((val)=>val.id!==product.id)];
            setCartList(newArr);
        }
        else {
            const newArr = [
                ...cartList.map((val)=>{
                    if(val.id!==product.id) return val;
                    else return {...product,qty:qty};
                }
            )
            ];
            setCartList(newArr);
        }
    }

    if(cartList.length===0) return(
        <main  className={pagestyles.cartSectionNoItems}>
        <h3>No Items In Cart Yet, go buy some things!</h3>
        <div>
            <Link to="/shop">Shop</Link>
        </div>
        </main>
    );
    return(
        <main  className={pagestyles.cartSection}>
            <h4>Total Price: ${totalPrice.toFixed(2)}</h4>
            {cartList.map(
                (val)=>{
                    return(
                        <CartCard 
                        key={val.id + 204}
                        product={val}
                        handleCartItemChange={handleCartItemChange}
                        />
                    )
                }
            )}
        </main>
    );
}
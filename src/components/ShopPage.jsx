import { Link, useOutletContext } from "react-router"
import pagestyles from "./Pages.module.css"
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ShopPage(){
    const [shoppingList,setShoppingList,cartList,setCartList,totalPrice,loading,error] = useOutletContext();


    const handleBuyBtn = (product, qty)=>{
        if (!Number.isInteger(qty) || qty <= 0) return;
        let flag = true;
        let newList = [...cartList.map((val)=>{
            if(val.id !== product.id) return val;
            else {
                flag = false;
                return {
                ...val,
                qty: qty+val.qty,
            }}
        })]
        if(flag){
            newList = [...newList,{...product, qty:qty}];
        }
        setCartList(newList);
    }



    if(error){
        return(
            <main className={pagestyles.pageSection}>
                <h3>Error loading products. Click to go back.</h3>
                <Link to="/">Home</Link>
            </main>
        )
    }

    if(loading) return (
        <main className={pagestyles.pageSection}>
            <h3>Loading...</h3>
        </main>
    )

    return(
        <main className={pagestyles.shopSection}>
            {shoppingList.map(
                (product) =>{
                    return (
                        <ProductCard 
                        product={product} 
                        key={product.id} 
                        handleBuyBtn={handleBuyBtn}
                        />
                    )
                }
            )}
        </main>
    )
}
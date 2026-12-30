import { useState, useEffect } from 'react';
import './App.css'
import NavBar from './components/NavBar';
import { Outlet } from 'react-router';


function App() {
  const [shoppingList,setShoppingList] = useState([]);
  const [cartList,setCartList] = useState([]);
  const itemsInCart = cartList.reduce((prev,val)=>val.qty+prev,0);
  const totalPrice = cartList.reduce((prev,val)=>(val.qty*val.price)+prev,0);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(false);

  useEffect(
    ()=>{
        async function fetchfxn(){
            try{
                const response = await fetch("https://fakestoreapi.com/products?limit=10");
                if(!response.ok) {
                    throw new Error(`HTTP Error: ${response.status}`);
                }
                const data = await response.json();
                setShoppingList([...data]);
            }
            catch(error){
                console.error(error);
                setError(true);
            }
            finally{
                setLoading(false);
            }
        }
        fetchfxn();
    },
    []
  )

  return (
    <div className='App'>
      <NavBar itemsInCart={itemsInCart}/>
      <Outlet context={[shoppingList,setShoppingList,cartList,setCartList,totalPrice,loading,error]}/>
    </div>
  );
}

export default App

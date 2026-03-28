import { useState } from 'react'
import './App.css'
import Banner from './component/Banner'
import Cart from './component/Cart'
import Footer from './component/Footer'
import Models from './component/Models'
import NavBar from './component/Navbar'
import Tab from './component/Tab'
import { ToastContainer } from 'react-toastify'

const modelsPromise = fetch('/data.json').then(res=> res.json());

function App() {
 
  const [active, setActive] = useState('model')
  const [cart, setCart] = useState([]);
  console.log(cart);
  

  return (
    <>
      <NavBar></NavBar>
      <Banner></Banner>
      <Tab cart={cart} active={active} setActive={setActive}></Tab>
      {active === 'model' && <Models cart={cart} setCart={setCart} modelsPromise={modelsPromise}></Models>}
      {active === 'cart' && <Cart cart={cart} setCart={setCart}></Cart>}
      <Footer></Footer>
      <ToastContainer />
    </>
  )
}

export default App

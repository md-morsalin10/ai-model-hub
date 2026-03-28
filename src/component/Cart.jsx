import React from 'react';
import Item from './Item';
import { toast } from 'react-toastify';

const Cart = ({ cart, setCart }) => {
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)
    const handlePayment = () => {
        setCart([])
        toast.success("Payment Successful");
    }
    return (
        <div className='py-15 container mx-auto'>
            {cart.length > 0 && <h2 className='text-2xl font-bold'>Total ({cart.length})</h2>}
           
            {cart.length === 0 &&  <div className='flex justify-center rounded-2xl items-center border-2 border-pink-400 bg-base-200 h-30'>
                <h2 className='text-3xl font-bold'>No Cart Available</h2>
            </div>}

            <div className='py-4'>
                {
                    cart.map(item => <Item cart={cart} setCart={setCart} item={item}></Item>)
                }
            </div>

            {cart.length > 0 && <div className='flex justify-between items-center bg-black text-white p-8 rounded-2xl'>
                <div>
                    <h2 className='text-2xl font-bold'>Total</h2>
                </div>
                <div>
                    <h2 className='text-2xl font-bold'>${totalPrice}</h2>
                </div>
            </div>}

            {cart.length> 0 && <div onClick={handlePayment} className='flex justify-center items-center p-6 rounded-2xl py-5 mt-8 bg-red-600'>
                <h2 className='text-white font-bold text-3xl'>Process To Checkout</h2>
            </div>}
        </div>
    );
};

export default Cart;
import React from 'react';
import { MdDeleteForever } from 'react-icons/md';
import { toast } from 'react-toastify';

const Item = ({ item,setCart,cart }) => {
    const handleDeletedBtn =(item)=>{
        const filterItem = cart.filter((cart)=> cart.title !== item.title);
        setCart(filterItem)
        toast.error(`${item.title} is Deleted`);
    }
    return (
        <div className='flex justify-between items-center border-2  p-5 hover:border-pink-500 rounded-2xl bg-base-200 my-5'>
            <div className='flex gap-4 justify-center items-center'>
                <div className='bg-white rounded-2xl'>
                    <img className='h-20 w-20 object-contain' src={item.image} alt="" />
                </div>
                <div>
                    <h2 className='text-2xl font-semibold'>{item.title}</h2>
                    <p>{item.description}</p>
                </div>
            </div>
            <div className='flex justify-center items-center gap-2'>
                <div className='flex flex-col justify-center items-center'>
                    <h2 className='text-3xl font-bold'>${item.price}</h2>
                    <span>per month</span>
                </div>
                <div>
                    <button onClick={()=> handleDeletedBtn(item)} className='btn bg-red-500 text-white'><MdDeleteForever /></button>
                </div>
            </div>
        </div>
    );
};

export default Item;
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Model = ({ model,cart, setCart }) => {
    // console.log(model);
    const [isSubscribe, setIsSubscribe] = useState(false);
    const handleSubBtn = () => {
        setIsSubscribe(true)
        setCart([...cart, model])
        toast.success(`${model.title} is added your cart`);
    }
    return (
        <div className="group shadow-lg rounded-2xl border overflow-hidden h-full border-zinc-300 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer bg-white">
            <div className='flex justify-center items-center h-56 bg-zinc-200 overflow-hidden'>
                <img className='w-40 h-40 object-contain transition-transform duration-500 group-hover:scale-110' src={model.image} alt="" />
            </div>
            <div className='p-5 space-y-4 flex flex-col grow'>
                <h2 className='text-4xl font-semibold'>{model.title}</h2>
                <p className='text-gray-700 font-normal grow'>{model.description}</p>
                <span className='flex items-end'><h1 className='text-4xl font-bold'>${model.price}</h1>/month</span>
            </div>
            <div className='p-5 pt-0'>
                <button onClick={handleSubBtn} className='btn w-full py-7 rounded-xl bg-red-700 text-white font-semibold text-lg'>{isSubscribe ? 'Subscribed' : 'Subscribe Now'}</button>
            </div>
        </div>
    );
};

export default Model;
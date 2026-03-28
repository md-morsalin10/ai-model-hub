import React, { use } from 'react';
import Model from './Model';

const Models = ({modelsPromise, cart, setCart}) => {

const modelData = use(modelsPromise);

    return (
        <div className='py-10'>
            <div className='text-center pb-20 space-y-3'>
                <h2 className='text-4xl font-extrabold'>Choose Your AI Model</h2>
                <p className='text-lg font-semibold text-black opacity-50'>One subscription gives you access to all frontier AI models</p>
            </div>
            <div className='container mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    modelData.map((model, ind)=> <Model cart={cart} setCart={setCart} key={ind} model={model}></Model>)
                }
            </div>
        </div>
    );
};

export default Models;
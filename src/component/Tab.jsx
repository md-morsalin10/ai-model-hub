import React from 'react';

const Tab = ({active, setActive, cart}) => {
    return (
        <div>
            {/* name of each tab group should be unique */}
            <div className="tabs justify-center bg-transparent tabs-box">
                <input type="radio" onClick={()=> setActive('model')} name="my_tabs_1" className={`${active === 'model' ? 'bg-pink-500 text-white' : ''} tab w-45 rounded-full`} aria-label="Model" defaultChecked/>
                <input type="radio" onClick={()=> setActive('cart')} name="my_tabs_1" className={`${active === 'cart' ? 'bg-pink-500 text-white' : ''} tab w-45 rounded-full`} aria-label={`Cart (${cart.length})`} />
                
            </div>
        </div>
    );
};

export default Tab;
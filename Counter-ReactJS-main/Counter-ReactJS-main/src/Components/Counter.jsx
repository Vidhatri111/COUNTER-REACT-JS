import React, { useState } from 'react'
import './Counter.css'
import increment from '../assets/plus.png'
import decrement from '../assets/close.png'

const Counter = () => {

    const [count, setcount] = useState(0);
    const [direction, setDirection] = useState("");

    const incrementNum = () => {
        setDirection("down");
        setcount(count + 1)
    }

    const decrementMum = () => {
        setDirection("up");
        setcount(count - 1)
    }

    return (
        <div className='counteBox'>
            <img src={increment} alt="" onClick={incrementNum} />
            
            <div className='countNum'>
                <div key={count} className={direction}>
                    <h2>{count}</h2>
                </div>
            </div>

            <img src={decrement} alt="" onClick={decrementMum} />
        </div>
    )
}
import './Counter.css'
export default Counter

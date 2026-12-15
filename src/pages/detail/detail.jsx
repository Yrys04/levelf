import './detail.css'

import { useState } from 'react';
import { useParams } from 'react-router-dom'
import { product } from '../../data'
import Card from '../../components/card/card';

function DetailPage({ add }) {

    const { id } = useParams()
    const number = Number(id)
    const [count, setCount] = useState(1)
    const finedProduct = product.find(item => item.id === number)

    function addcard (){
        add(finedProduct, count)
        alert('Товар добавлен в корзину')
    }

    return (
        <div>
            <div className='detail-container'>
            <img src={finedProduct.img} alt="" />
            <div className='detail-page'>
                <div className='detail-block'>
                    <h1>{finedProduct.name}</h1>
                    <p>{finedProduct.desc}</p>
                    <h2>{finedProduct.price}</h2>
                </div>
                <div className='detail-btn'>
                    <button onClick={() => addcard()}>Заказать</button>
                    <div className='counter'>
                        <button onClick={() => setCount(count + 1)}>+</button>
                        <span>{count}</span>
                        <button onClick={() => count > 1 ? setCount(count - 1) : 1}>-</button>
                    </div>
                </div>
            </div>      
        </div>

        <div className='detail-bottom'>
            <h2>Добавьте к заказу</h2>
             <div className='products'>
                    {
                        product.map(item => <Card data = {item} />)
                    }
                </div>
        </div>

        </div>

        
    )
}

export default DetailPage;

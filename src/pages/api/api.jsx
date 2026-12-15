import { useEffect, useState } from "react";
import './api.css'
import axios from 'axios'

function Apipage() {

    const [name, setName] = useState('')
    const [message, setMessage] = useState('')
    const [allMessage, setAllmessage] = useState([ ])

    async function postData() {
        await axios.post('https://study-pract.onrender.com/api/messages', {name, message})
        setName('')
        setMessage('')
        getData()
    }

    async function getData() {
        const res = await axios.get('https://study-pract.onrender.com/api/messages')
        setAllmessage(res.data)
    }

    async function deleteData(id) {
        await axios.delete(`https://study-pract.onrender.com/api/messages/${id}`)
        getData()
    }

    async function changeData(id) {
        const text = prompt('Жаны маалымат:')
        if(text){
            await axios.patch(`https://study-pract.onrender.com/api/messages/${id}`, {message: text})
            getData()
        }
    }

    useEffect(() => { 
        getData()
    }, [])

    return (
        <div className='api-page'>  
            <div className='send'>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Введите имя'/>
                <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder='Сообщение' />
                <button onClick={() => postData()}>Отправить</button>
            </div>
            {
                allMessage.map(item => (
                    <div className="chat">
                        <b>{item.name}: {item.message}</b>
                        <button onClick={() => deleteData(item._id)}>Удалить</button>
                        <button onClick={() => changeData(item._id)}>Изменить</button>
                    </div>                 
                ))
            }
            <div>
            </div>
        </div>
    )
}

export default Apipage; 

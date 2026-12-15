import './App.css';
import Footer from './components/footer/footer';
import Header from './components/header/header';
import Header2 from './components/header2/header2';
import Apipage from './pages/api/api';
import BasketPage from './pages/basket/basket';
import DetailPage from './pages/detail/detail';
import HomePage from './pages/home/home';
import { Routes, Route } from 'react-router-dom'
import { useState } from 'react';



function App() {

  const [card, setCard] = useState([])

  function AddtoCard(item, count) {
    const order = card.find(i => i.id === item.id)
    if (order) {
      setCard(card.map(i => i.id ===item.id ? {...i, count: i.count + count } : i))
    } else {
      setCard([...card, {...item, count: count }])
    }
  }

  function DeleteCard( id ) {
    setCard(card.filter(i => i.id !== id))
  }

  return ( 
    <div className="App">
      <Header2 />
      <Routes>
        <Route path='/' element={ <HomePage />} />
        <Route path='/detail/:id' element={ <DetailPage add={AddtoCard}/>} />
        <Route path='/basket' element={<BasketPage basket = {card} deleteCard={DeleteCard}/>} />
      </Routes>
      <Footer />
      

      {/* <Header />
      <Apipage /> */}
    </div>
  );
}

export default App;



import './header2.css' 
import logo from '../../img/logo.svg'
import { SlBasket } from "react-icons/sl";
import { NavLink } from 'react-router-dom'


function Header2() {
    return(
        <div className='header2'>
            <NavLink to="/">
                <img src={logo} alt="" />
            </NavLink>
            <div className='btn'>
                <NavLink className='basket' to="/basket">
                    <SlBasket size={30} />
                </NavLink>
                <button>Сделать заказ</button>
            </div>
        </div>
    ) 
}

export default Header2;   
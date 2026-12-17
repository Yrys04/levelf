import './footer.css'
import footerlogo from '../../img/footerlogo.png'
import { NavLink } from 'react-router-dom';

function Footer () {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                <div className='nav'>
                    <NavLink>О компании</NavLink>
                    <NavLink>Товары</NavLink>
                    <NavLink>Сертификаты</NavLink>
                </div>
            <div className='logo'>
                <img src={footerlogo} alt="" />
            </div>
            <div className="contacts">
                    <div className="phones">
                        <NavLink>8-939-748-21-49</NavLink>
                        <NavLink>8-917-924-11-89</NavLink>
                    </div>
                    <NavLink className="email">
                        level.food2023@yandex.ru
                    </NavLink>
                    <p className="footer-address">
                        Республика Татарстан, г<br />
                        Казань, ул Родины, зд. 2 к.<br />
                        3, помещ. 207
                    </p>
                    <p className="footer-legal">ООО "ЛЕВЕЛ ФУД"</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;
import './footer.css'
import footerlogo from '../../img/footerlogo.png'

function Footer () {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                <ul className='nav'>
                    <li><a href="">О компании</a></li>
                    <li><a href="">Товары</a></li>
                    <li><a href="">Сертификаты</a></li> 
                </ul>
            <div className='logo'>
                <img src={footerlogo} alt="" />
            </div>
            <div className="contacts">
                    <div className="phones">
                        <a href="tel:8-939-748-21-49">8-939-748-21-49</a>
                        <a href="tel:8-939-748-21-49">8-917-924-11-89</a>
                    </div>
                    <a href="tel:8-939-748-21-49" className="email">
                        level.food2023@yandex.ru
                    </a>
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
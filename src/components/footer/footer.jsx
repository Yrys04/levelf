import './footer.css'
import footerlogo from '../../img/footerlogo.png'

function Footer () {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                <ul className='nav'>
                    <li><button>О компании</button></li>
                    <li><button>Товары</button></li>
                    <li><button>Сертификаты</button></li> 
                </ul>
            <div className='logo'>
                <img src={footerlogo} alt="" />
            </div>
            <div className="contacts">
                    <div className="phones">
                        <button>8-939-748-21-49</button>
                        <button>8-917-924-11-89</button>
                    </div>
                    <button className="email">
                        level.food2023@yandex.ru
                    </button>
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
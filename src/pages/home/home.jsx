import './home.css'
import main from '../../img/main.svg'
import arrow from '../../img/arrow.svg'
import { product } from '../../data'
import Card from '../../components/card/card'
import about from '../../img/about.png'
import about2 from '../../img/about2.png'
import food from '../../img/food.png'

function HomePage() {

    const blocks = [
        { name: "Профессионализм", desc: "Квалифицированные сотрудники с опытом работы с премиальным мясом" },
        { name: "Цена-качество", desc: "Оптимальное соотношение стоимости и качества премиальной продукции" },
        { name: "Опт и разница", desc: "Работаем как с оптовыми поставками, так и с розничной доставкой" },
        { name: "Гарантии", desc: "Долгосрочные гарантии на свежесть и качество продукции" },
        { name: "Особые условия", desc: "Специальные условия для постоянных клиентов и партнеров" },
        { name: "Высокий сервис", desc: "Индивидуальный подход и высокий уровень обслуживания клиентов" },
    ]

    return (
        <div className=''>
            <div className='home-container'>
                <div className='content'>
                    <h1>Level food - ваши <br /> качественные <br /> поставки <br /> премиального мяса</h1>
                    <p>Мы - динамично развивающаяся компания в <br /> сфере ресторанного бизнеса (Horeca) с <br /> индивидуальным подходом к каждому клиенту</p>
                    <button>Сделать заказ</button>
                </div>
                <div>
                    <img src={main} alt="" />
                </div>
            </div>
            <div className='container-block'>
                {
                    blocks.map(item => (
                        <div className='item'>
                            <img src={arrow} alt="" />
                            <h3>{item.name}</h3>
                            <p>{item.desc}</p>
                        </div>
                    ))
                }
            </div>

            <div className='container-card'>
                <div className='card-title'>
                    <h2>Товары</h2>
                    <a href="">Смотреть все</a>
                </div>
                <div className='products'>
                    {
                        product.map(item => <Card data = {item} />)
                    }
                </div>
            </div>

            <div className='about-container'>
                <div className='about'>
                    <div className='content-about'>
                        <p> Level Food — это синоним премиального качества и <br />
                            широкого ассортимента мясной продукции. Мы гордимся <br />
                            тем, что предлагаем нашим клиентам только лучшее мясо, <br />
                            соответствующее высочайшим стандартам. Каждый продукт <br />
                            проходит строгий контроль качества, чтобы вы могли быть <br />
                            уверены в его свежести, вкусе и пользе.
                        </p>
                        <img src={about} alt="" />
                    </div>

                    <div className='about2'>
                        <div className='content-about2'>
                            <img src={about2} alt="" />
                            <div>
                                <p> Разнообразие продукции позволяет удовлетворить запросы <br />
                                    даже самых взыскательных клиентов. Мы предлагаем как <br />
                                    оптовые поставки для ресторанов и предприятий HoReCa, <br />
                                    так и розничные заказы для частных клиентов. Благодаря <br />
                                    собственному логистическому парку и складу в Казани, мы <br />
                                    обеспечиваем быструю доставку и всегда поддерживаем <br />
                                    оптимальный запас продукции.
                                </p>
                                <p> Level Food — это не просто поставщик мяса, это гарантия <br />
                                    качества, свежести и высокого сервиса. Мы ценим каждого <br />
                                    клиента и стремимся предложить лучшее, чтобы ваши блюда <br />
                                    всегда были безупречными.
                                </p>
                            </div>
                        </div>

                        <div className='food-content'>
                            <img src={food} alt="" />
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage;
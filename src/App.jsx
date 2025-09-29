import { useState } from 'react'
import './App.css'
import Carmy from './assets/lilyy.webp'
import Cjoa from './assets/b214.png'
import Curs from './assets/coof.jpg'
import Slider1 from './assets/slider1.png'
import Slider2 from './assets/slider2.png'
import Slider3 from './assets/slide3.png'
import Slider4 from './assets/slider4.png'
import {Swiper, SwiperSlide }from 'swiper/react'
import {Autoplay} from 'swiper/modules'
import 'swiper/css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <header>
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay:3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={Slider1} alt="" />
          </SwiperSlide>
          <SwiperSlide>
          <img src={Slider2} alt="" />
          </SwiperSlide>
          <SwiperSlide>
          <img src={Slider3} alt="" />
          </SwiperSlide>
          <SwiperSlide>
          <img src={Slider4} alt="" />
          </SwiperSlide>
        </Swiper>
        </header>
        <section className="produtos">

          {/* Produto 1 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Cjoa} alt="" className="img-card" />
              <h2 className="titulo-card">Botica 214</h2>
              <p className="desc">Botica 214 Fiji Paradise Fougère Especiado Eau De Parfum 90ml</p>
              <p className="preco">R$ 229,90</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ☆</span> (350)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          {/* Produto 2 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Carmy} alt="" className="img-card" />
              <h2 className="titulo-card">Lily</h2>
              <p className="desc">Combo Lily: Eau de Parfum 75ml + Creme Acetinado Hidratante Desodorante 250g</p>
              <p className="preco">R$ 449,90</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (308)</div>
              <div className="off">- 5%</div>
            </div>
          </a>

          {/* Produto 3 */}
          <a href="#" className="link-card">
            <div className="card">
              <img src={Curs} alt="" className="img-card" />
              <h2 className="titulo-card">Coffee</h2>
              <p className="desc">Coffee Woman Lucky Desodorante Colônia 100ml</p>
              <p className="preco">R$ 209,90</p>
              <div className="avaliacao"> <span>★ ★ ★ ★ ★</span> (280)</div>
              <div className="off">- 10%</div>
            </div>
          </a>

          </section>
        <section className="destaque">

          <iframe src="https://www.youtube.com/embed/vVpTkJxv9pk?autoplay=1&mute=1&controls=0&loop=1&playlist=vVpTkJxv9pk&modestbranding=1&showinfo=0" frameborder="0" allow="autoplay; fullscreen"></iframe>
         </section>
        <footer>
          <img src="" alt="" className="logo-footer"/>

          <div className="social-icons">
            <div className="icon">
              <img src="" alt="" id="instagram"/>
            </div>
            <div className="icon">
            <img src="" alt="" id="whatsapp"/>
            </div>
            <div className="icon">
            <img src="" alt="" id="tiktok"/>
            </div>
            <div className="icon">
            <img src="" alt="" id="youtube"/>
            </div>
          </div>
          </footer>
      </main>
    </>
  )
}

export default App

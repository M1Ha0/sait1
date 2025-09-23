import { useState } from 'react'
import './section2.css'
import dez  from '../assets/dezinfect.png'
import avto  from '../assets/avto-him.png'
import bit  from '../assets/bit-him.png'


function Section2() {
  const [count, setCount] = useState(0)

  return (
    <main className='break'>
      <section className='breakjr'>
        <div className='line1'></div>
        <h1 className='work' >КОНТРАКТНОЕ ПРОИЗВОДСТВО</h1>
        <nav className='countbad'>
          <div className='bad'>
            <div className='badmal'>
            <h3 className='text3'>Автомобильная химия</h3>
            <p className='textmal'>Безусловно, сплочённость команды профессионалов позволяет оценить значение форм воздействия.</p>
            </div>
            <img src={avto} alt="" />
          </div>
           <div className='bad'>
            <div className='badmal'>
              <h3 className='text3'>Бытовая химия</h3>
              <p className='textmal'>А также стремящиеся вытеснить традиционное производство, нанотехнологии функционально разнесены на независимые элементы.</p>
            </div>
            <img src={bit} alt="" />
          </div>
           <div className='bad'>
            <div className='badmal'>
              <h3 className='text3'>Дезинфицирующие средства</h3>
              <p className='textmal'>Лишь интерактивные прототипы призваны к ответу.</p>
            </div>
            <img src={dez} alt="" />
          </div>
           <div className='bad'>
            <div className='badmal'>
              <h3 className='text3'>Пищевые аэрозоли</h3>
              <p className='textmal'>Безусловно, сплочённость команды профессионалов позволяет оценить значение форм воздействия.</p>
            </div>
            <img src={dez} alt="" />
          </div>
           <div className='bad'>
            <div className='badmal'>
              <h3 className='text3'>Косметическая продукция</h3>
              <p className='textmal'>Лишь интерактивные прототипы призваны к ответу.</p>
            </div>
            <img src={avto} alt="" />
          </div>
           <div className='bad'>
            <div className='badmal'>
              <h3 className='text3'>Краски аэрозольные</h3>
              <p className='textmal'>А также стремящиеся вытеснить традиционное производство, нанотехнологии функционально разнесены на независимые элементы.</p>
            </div>
            <img src={bit} alt="" />
          </div>
        </nav>
      </section>
    </main>
  )
}
export default Section2
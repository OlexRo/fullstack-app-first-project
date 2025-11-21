import React from 'react'
//Стили для Header
import styles from './footer.module.css'
//React-пакет для перехода между страницами
import {Link} from 'react-router-dom'
//Картинки
import logo from '../../assets/img/logo.svg'
import seti_1 from '../../assets/img/seti_1.svg'
import seti_2 from '../../assets/img/seti_2.svg'
import seti_3 from '../../assets/img/seti_3.svg'

//Компонент шапки
function Footer() {
	return (
		<footer className={styles.Footer_Wrapper}>
            <nav>
                <p>Навигация по  сайту</p>
				<Link to='/'>
					Главная
				</Link>
				<Link to='/blog'>
					Блог
				</Link>
				<Link to='/o_nas'>
					О нас
				</Link>
			</nav>
            <div className={styles.Footer_Block_1}>
                <Link to='/'>
                    <img src={logo} alt='logo' title='logo'/>
                </Link>
                <p>Наши социальные  сети</p>
                <div className={styles.Footer_Block_1_1}>
                    <button type='button'>
                        <img src={seti_1} alt='seti_1' title='seti_1'/>
                    </button>
                    <button type='button'>
                        <img src={seti_2} alt='seti_2' title='seti_2'/>
                    </button>
                    <button type='button'>
                        <img src={seti_3} alt='seti_3' title='seti_3'/>
                    </button>
                </div>
            </div>
            <div className={styles.Footer_Block_2}>
                <p>Наши контакты</p>
                <p>тел: 8-800-555-35-35</p>
                <p>e-mail: alina123@mail.ru</p>
                <p>Copyright © 2024 «ВекторПро»</p>
            </div>
		</footer>
	)
}

export default Footer;
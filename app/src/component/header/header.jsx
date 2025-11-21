//Стили для Header
import styles from './header.module.css'
//React-пакет для перехода между страницами
import {Link} from 'react-router-dom'
//Картинки
import logo from '../../assets/img/logo.svg'

//Компонент шапки
// eslint-disable-next-line react/prop-types
function Header({children}) {
	return (
		<header className={styles.Header_Wrapper}>
			{/*Логотип сайта*/}
			<Link to='/'>
				<img src={logo} alt='logo' title='logo'/>
			</Link>
			{/*Ссылки между страницами*/}
			<nav>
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
			{children}
		</header>
	)
}

export default Header;
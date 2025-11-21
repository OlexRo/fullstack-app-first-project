//React-пакет для перехода между страницами
import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
//Страницы
import Header from './component/header/header.jsx'
import Footer from './component/footer/footer.jsx'
import BlogList from './pages/blog_list/blog_list.jsx'
import Glavnaya from './pages/glavnaya/glavnaya.jsx'
import ONas from './pages/o_nas/o_nas.jsx'
import LkUserUpdate from './pages/Lk_user_update/Lk_user_update.jsx'
import LkAdmin from './pages/Lk_admin/Lk_admin.jsx'
import LkUser from './pages/Lk_user/Lk_user.jsx'
import Blog from './pages/blog/blog.jsx'
import Zapis from './pages/zapis/zapis.jsx'
import Raspisanie from './pages/raspisanie/raspisanie.jsx'
import ModalWindow from './component/modal_Window/modal_Window.jsx'
import Modal_regist from './component/modal_regist/modal_regist.jsx'
import Modal_login from './component/modal_login/modal_login.jsx'
import './component/modal_Window/modal_Window.css'
import icon_LK from './assets/img/icon_LK.svg'
import axios from "axios"
import {useNavigate} from 'react-router-dom';

//Главный узел сайта
function App() {

    const[modalActive, setModalActive] = useState(false);
    const[modalLogin, setModalLogin] = useState(false);

    const navigate = useNavigate();
    //Кнопка входа в аккаунт
    const Login_button = (e) => {
        e.preventDefault();
        try {
            axios.get('http://localhost:3000/')
            .then(res => {
                if(res.data.role === "Администратор") {
                    navigate('/Lk_admin');
                    window.location.reload();
                }
                else if(res.data.role === "Клиент"){
                    navigate('/Lk_user');
                    window.location.reload();
                }
            })
        }
        catch (err) {
            console.log(err);
        }
    };

    return (
    <div>
        {/*Модальное окно*/}
        <ModalWindow
            active={modalActive}
            setActive={setModalActive}
        >
            {modalLogin
                ? <Modal_regist>
                    <button
                        onClick={() => setModalLogin(false)}
                        className='Button_Login'
                        type='button'>
                        Войти
                    </button>
                </Modal_regist>
                :<Modal_login>
                    <button
                        onClick={() => setModalLogin(true)}
                        className='Button_Login'
                        type='button'>
                        Регистрация
                    </button>
                </Modal_login>}
        </ModalWindow>
        {/*Компонент шапка сайта*/}
        <Header>
			<button
                id='User_Icon_Modal'
                onClick={() => setModalActive(true)} 
                type='button'>
				<img src={icon_LK} alt='icon_LK' title='icon_LK'/>
			</button>
            <button
                id='User_Icon'
                onClick={Login_button}
                type='button'>
                <img src={icon_LK} alt='icon_LK' title='icon_LK'/>
            </button>
        </Header>
        {/*Переходы между страницами*/}
        <Routes>
            <Route path='/' element={<Glavnaya/>}/>
            <Route path='/zapis' element={<Zapis/>}/>
            <Route path='/blog' element={<Blog/>}/>
            <Route path='/blog_list/:id' element={<BlogList/>}/>
            <Route path='/o_nas' element={<ONas/>}/>
            <Route path='/Lk_user_update/:id' element={<LkUserUpdate/>}/>
            <Route path='/Lk_admin' element={<LkAdmin/>}/>
            <Route path='/Lk_user' element={<LkUser/>}/>
            <Route path='/modal_login' element={<Modal_login/>}/>
            <Route path='/raspisanie' element={<Raspisanie/>}/>
        </Routes>
        {/*Компонент подвал сайта*/}
        <Footer/>
    </div>
    )
}

export default App

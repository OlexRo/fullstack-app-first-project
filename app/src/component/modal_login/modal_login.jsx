import axios from "axios";
import { useState, useEffect } from "react";
import styles from "./modal_login.module.css";
import {useNavigate} from 'react-router-dom';
import glaz1 from "../../assets//img//glaz1.png";
import glaz2 from "../../assets//img//glaz2.png";


// eslint-disable-next-line react/prop-types
export default function Modal_login ({children}) {

    const navigate = useNavigate();
    axios.defaults.withCredentials = true; 
    const[user_auth, set_user_auth] = useState({
        login: '',
        password: ''
    });
    const Inp_Ath = (e) => {
        const { name, value } = e.target;
        set_user_auth(prev => ({ ...prev, [name]: value }));
        console.log(value);
    };

    //Скрытие и показ пароля
    const [pokazat_Password, setPokazat_Password] = useState(false);
    const toggleShowPassword = () => {
        setPokazat_Password(!pokazat_Password);
    };

    //Кнопка входа в аккаунт
    const Login_button = (e) => {
        e.preventDefault();
        try {
            axios.post('http://localhost:3000/login', user_auth)
            .then(res => {
                if(res.data.Status === "Администратор") {
                    navigate('/Lk_admin');
                    localStorage.setItem('User_Icon', 'flex');
                    localStorage.setItem('User_Icon_Modal', 'none');
                    window.location.reload();
                }
                else if(res.data.Status === "Клиент"){
                    navigate('/Lk_user');
                    localStorage.setItem('User_Icon', 'flex');
                    localStorage.setItem('User_Icon_Modal', 'none');
                    window.location.reload();
                }
                else if(res.data.Status !== "Администратор" || res.data.Status !== "Клиент") {
                    alert("Ошибка");
                    console.log(res.data)
                }
            })
        }
        catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        const storedUser_Icon= localStorage.getItem('User_Icon');
        const storedUser_Icon_Modaln= localStorage.getItem('User_Icon_Modal');
        if(storedUser_Icon) {
            document.querySelector('#User_Icon').style.display = storedUser_Icon;
        }
        if(storedUser_Icon_Modaln) {
            document.querySelector('#User_Icon_Modal').style.display = storedUser_Icon_Modaln;
        }
    }, []);

    return (
        <div className={styles.Modal_Login_Wrapper}>
            <h1>Вход</h1>
            <label>
                <input type="text" placeholder="Введите логин" name="login"  onChange={Inp_Ath}/>
            </label>
            <label>
                <input 
                    type={pokazat_Password ? 'text' : 'password'}
                    placeholder="Введите пароль" 
                    name="password"  
                    onChange={Inp_Ath}/>
            </label>
            <button type="button" className={styles.Button_Glaz} onClick={toggleShowPassword}>
                {pokazat_Password ? <img src={glaz1}/> : <img src={glaz2}/> }
            </button>
            <button
                onClick={Login_button}
                className={styles.Modal_Login_Wrapper_Button} 
                type='button'>
                Войти
            </button>
            {children}
        </div>
    )
}  
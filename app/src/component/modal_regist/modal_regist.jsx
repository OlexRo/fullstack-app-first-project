import { useState, useEffect } from "react";
import styles from "./modal_regist.module.css"
import axios from "axios"
import glaz1 from "../../assets//img//glaz1.png";
import glaz2 from "../../assets//img//glaz2.png";

// eslint-disable-next-line react/prop-types
export default function Modal_regist({children}) {

    const[user_reg, set_user_reg] = useState({
        name: '',
        login: '',
        password: '',
        repeat_password: ''
    });

    //Проверка Пароля
    const [passwords_proverka, setPasswords_proverka] = useState(null);

    const Inp = (e) => {
        const { name, value } = e.target;
        set_user_reg(prev => {
        const newState = { ...prev, [name]: value }; 
        
        if (name === 'password' || name === 'repeat_password') {
            setPasswords_proverka(newState.password === newState.repeat_password);
        }

        return newState; 
        });
    };

    useEffect(() => {
        setPasswords_proverka(user_reg.password === user_reg.repeat_password);
    }, [user_reg.password, user_reg.repeat_password]);

    //Скрытие и показ пароля
    const [pokazat_Password, setPokazat_Password] = useState(false);
    const toggleShowPassword = () => {
        setPokazat_Password(!pokazat_Password);
    };

    //Функция отпраки данных на сервер для регистрации
    const register_button = (e) => {
        e.preventDefault();
        try {
            axios.post('http://localhost:3000/regist', user_reg)
            alert('Вы зарегистрировались')
        }
        catch (err) {
            alert('Ошибка при регистрации, попробуйте еще раз');
        }
    };

    return(
        <div className={styles.Modal_Regist_Wrapper}>
            <h1>Регистрация</h1>
            <label>
                <input type="text" placeholder="Введите имя" name="name" onChange={Inp}/>
            </label>
            <label>
                <input type="text" placeholder="Введите логин" name="login" onChange={Inp}/>
            </label>
            <label>
                <input type={pokazat_Password ? 'text' : 'password'}  placeholder="Введите пароль" name="password" onChange={Inp}/>
            </label>
            <label>
                <input 
                    style={{ borderColor: passwords_proverka === false ? 'red' : passwords_proverka ? 'green' : '' }}
                    type={pokazat_Password ? 'text' : 'password'}
                    onChange={Inp} 
                    placeholder="Повторите пароль" 
                    name="repeat_password"/>
            </label>
            <button type="button" className={styles.Button_Glaz} onClick={toggleShowPassword}>
                {pokazat_Password ? <img src={glaz1}/> : <img src={glaz2}/> }
            </button>
            <button
                onClick={register_button}
                className={styles.Modal_Regist_Wrapper_Button} 
                type='button'>
                Регистрация
            </button>
            {children}
        </div>
    )
}
import styles from './Lk_user_update.module.css';
import {Link} from 'react-router-dom';
import {useNavigate} from 'react-router-dom';
import { useState } from "react";
import axios from "axios";


function LkUserUpdate() {

	const lkID = location.pathname.split('/')[2]
	const navigate = useNavigate();
    axios.defaults.withCredentials = true; 

    const[lkUpdate, setLkUpdate] = useState({
        name: '',
        surname: '',
		patronymic: '',
        birthday: '',
        phone: '',
        mail: ''
    });
	
	const Inp_Lk_Obnova = (e) => {
        const { name, value } = e.target;
        setLkUpdate(prev => ({ ...prev, [name]: value }));
        console.log(value);
    };

	const Updata = (e) => {
        e.preventDefault();
        try {
            axios.put(`http://localhost:3000/LK/` + lkID, lkUpdate)
                .then(res => console.log(res))
            End()
        }
        catch (err) {
            console.log(err);
        }
    };

	//Выход
	const End = () => {
        axios.post('http://localhost:3000/end')
            .then(res => {
                if (res.data.Status === "Вы вышли") {
                    navigate('/')
                    console.log("Вы успешно вышли");
                    localStorage.setItem('User_Icon', 'none');
                    localStorage.setItem('User_Icon_Modal', 'flex');
                    window.location.reload();
                }
            })
            .catch(err => console.log(err))
    };

	return (
		<main className={styles.Lk_Wrapper}>
			<div className={styles.Lk_Zagolovok}>
				<h1>Редактирование профиля</h1>
			</div>
			<div className={styles.Lk_Block}> 
				<label htmlFor="inp1">Имя</label>
				<input onChange={Inp_Lk_Obnova} placeholder='Ваше имя' name='name' type="text" id="inp1"/>

				<label htmlFor="inp2">Фамилия</label>
				<input onChange={Inp_Lk_Obnova} name='surname' placeholder='Ваша фамилия' type="text" id="inp2"/>

				<label htmlFor="inp3">Отчество</label>
				<input onChange={Inp_Lk_Obnova} placeholder='Ваше отчество' name='patronymic' type="text" id="inp3"/>

				<label htmlFor="inp4">Дата рождения</label>
				<input onChange={Inp_Lk_Obnova} placeholder='Дата вашего рождения' name='birthday' type="tel" id="inp4"/>

				<label htmlFor="inp5">Номер телефона</label>
				<input onChange={Inp_Lk_Obnova} placeholder='Ваш ноиер телеофна' name='phone' type="tel" id="inp5"/>

				<label htmlFor="inp6">E-mail</label>
				<input onChange={Inp_Lk_Obnova} placeholder='Ваш email' name='mail' type="email" id="inp6"/>

				<Link to='/Lk_user'>
					<button type='button' onClick={Updata}>Сохранить</button>
				</Link>
			</div>
		</main>
	)
}

export default LkUserUpdate;
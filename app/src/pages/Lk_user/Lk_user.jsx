import styles from './Lk_user.module.css';
import {Link} from 'react-router-dom';
import img_lk from '../../assets/img/img_lk.svg';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';
import {useState, useEffect} from 'react';

function LkUser() {
    const navigate = useNavigate();
	const [login, setLogin] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [id, setID] = useState('');
    const [surname, setSername] = useState('');
    const [patronymic, setPatronymic] = useState('');
    const [birthday, setBirthday] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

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

	//Вывод данных пользователя
	useEffect(() => {
        axios.get('http://localhost:3000')
            .then(res => {
                if(res.data.Status === "Успешно") {
                    setName(res.data.name);
                    setLogin(res.data.login);
                    setRole(res.data.role);
                    setID(res.data.id_users);
                    setPatronymic(res.data.patronymic);
                    setBirthday(res.data.birthday);
                    setPhone(res.data.phone);
                    setEmail(res.data.mail);
                    setSername(res.data.surname);
                }
            })
            .then(err => console.log(err));
    }, []);

    useEffect(() => {
        const storedUser_Icon= localStorage.getItem('User_Icon');
        const storedUser_Icon_Modaln= localStorage.getItem('User_Icon_Modal');

        if(storedUser_Icon_Modaln) {
            document.querySelector('#User_Icon_Modal').style.display = storedUser_Icon_Modaln;
        }
        if(storedUser_Icon) {
            document.querySelector('#User_Icon').style.display = storedUser_Icon;
        }
    }, []);

    //Вывод запесей пользователя
    const [zapis, setZapis] = useState([]);
    useEffect(() => {
        axios.get(`http://localhost:3000/zapis`)
            .then((res => {
                    setZapis(res.data)
                }
            ))
            .catch((err) => {
                console.log(err)
            });
    }, []);

	return (
		<main className={styles.Lk_User_Wrapper}>
			<div className={styles.Lk_User_Zagolovok}>
				<h1>Личный кабинет</h1>
                <p>{role} {login}</p>
				<button type='button' onClick={End}>
					Выйти из ЛК
				</button>
			</div>
			<div className={styles.Lk_User_Block}> 
				<div className={styles.Lk_User_Block_1}>
                    <div className={styles.Lk_User_Dannie}>
                        <p>Персональные данные</p>
                        <p>Имя: {name}</p>
                        <p>Фамилия: {surname}</p>
                        <p>Отчество: {patronymic}</p>
                        <p>Дата Рождения: {birthday}</p>
                        <p>Телефон: {phone}</p>
                        <p>E-mail: {email}</p>
                    </div>
					<Link to={`/Lk_user_update/${id}`}>
						<button>
							Редактировать профиль
						</button>
					</Link>
				</div>
				<img src={img_lk} alt='img_lk' title='img_lk'/>
                <div className={styles.Lk_User_Block_2}>
					<p>Информация о записях</p>
					{/* <p>Пока что вы никуда не записаны :(</p> */}
                    <div className={styles.scroll}>
                        {zapis.map(item => (
                            <div key={item.id_zapis} className={styles.zapis}>
                                <p>{item.subject}</p>
                                <p>{item.weekday}</p>
                                <p>{item.time}</p>
                            </div>
                        ))}
                    </div>
					<Link to='/zapis'>
						<button>Записаться на занятие</button>
					</Link>
				</div>
			</div>
		</main>
	)
}

export default LkUser;
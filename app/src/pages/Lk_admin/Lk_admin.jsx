import { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom';
import axios from "axios"
import styles from './Lk_admin.module.css'
import {Link} from 'react-router-dom'

function LkAdmin() {
	const navigate = useNavigate();
	const [login, setLogin] = useState('');
    const [name, setName] = useState('');
    const [role, setRole] = useState('');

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

	//Сбор данных из полей для статьи
	const[blog, setBlog] = useState({
        title: '',
        content: ''
    });
	
	const Inp_blog = (e) => {
        const { name, value } = e.target;
        setBlog(prev => ({ ...prev, [name]: value }));
        console.log(value);
    };

	//Создание статьи
	const blog_click = (e) => {
        e.preventDefault();
        try {
            axios.post('http://localhost:3000/blog', blog)
			alert('Статья добавлена')
			window.location.reload();
        }
        catch (err) {
            console.log(err);
        }
    };

	//Вывод данных пользователя
	useEffect(() => {
		axios.get('http://localhost:3000')
			.then(res => {
				if(res.data.Status === "Успешно") {
					setName(res.data.name);
					setLogin(res.data.login);
					setRole(res.data.role);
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
			axios.get(`http://localhost:3000/zapis_admin`)
				.then((res => {
						setZapis(res.data)
					}
				))
				.catch((err) => {
					console.log(err)
				});
		}, []);

		
	return (
		<main className={styles.Lk_Admin_Wrapper}>
			<div className={styles.Lk_Admin_Zagolovok}>
				<h1>Личный кабинет</h1>
                <p>{role} {login}</p>
				<button type='button' onClick={End}>
					Выйти из ЛК
				</button>
			</div>
			<div className={styles.Lk_Admin_Block}> 
				<div className={styles.Lk_Admin_Block_1}>
                    <p>Персональные данные</p>
                    <p>Имя: {name}</p>
                    <p>E-mail: akr0bAt@mail.ru</p>
					<Link to='/raspisanie'>
						<button>Составить расписание</button>
					</Link>
				</div>

				<div className={styles.scroll}>
					<p>Записи на занятия</p>
					{zapis.map(item => (
						<div key={item.id_zapis} className={styles.zapis}>
							<p>{item.subject}</p>
							<p>{item.teacher}</p>
							<p>{item.weekday}</p>
							<p>{item.time}</p>
							<p>{item.surname}</p>
						</div>
					))}
                </div>

				<div className={styles.Lk_Admin_Block_2}>
					<p>Добавление статьи</p>
					<label htmlFor="inp">Заголовок</label>
                    <input required type="text" name="title" onChange={Inp_blog} placeholder="Введите заголовк для статьи" id="inp"/>
                    <label htmlFor="text">Текст</label>
                    <textarea required name="content" onChange={Inp_blog} placeholder="Введите текст статьи" id="text" cols="30" rows="10"></textarea>
					<button type="button" onClick={blog_click}>Добавить</button>
				</div>
			</div>
		</main>
	)
}

export default LkAdmin;
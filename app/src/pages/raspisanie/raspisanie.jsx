import { useState, useEffect } from 'react';
import styles from './raspisanie.module.css'
import axios from "axios"


function Raspisanie() {

	const[raspis, setRaspis] = useState ({
		subject: '',
		teacher: '',
        weekday: '',
        time: ''
	})

	const Inp_Raspis = (e) => {
        const { name, value } = e.target;
        setRaspis(prev => ({ ...prev, [name]: value }));
        console.log(value);
    };

	const raspis_button = (e) => {
        e.preventDefault();
        try {
            axios.post('http://localhost:3000/raspis', raspis)
            alert('расписание составлено')
			window.location.reload();
        }
        catch (err) {
            console.log(err);
        }
    };

	const [raspis_vivod, setRaspis_vivod] = useState([]);
    useEffect(() => {
        axios.get(`http://localhost:3000/raspis`)
            .then((res => {
					setRaspis_vivod(res.data)
                }
            ))
            .catch((err) => {
                console.log(err)
            });
    }, []);

	// Удаление расписания
    const raspisDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/raspis/` + id)
            window.location.reload();
        } catch(err) {
            console.log(err);
        }
    };

	return (
		<main className={styles.Raspisanie_Wrapper}>
			<div className={styles.Raspisanie_Zagolovok}>
				<h1>Расписание</h1>
			</div>

			<div className={styles.Raspisanie_Block}>
				<div className={styles.Raspisanie_Block_1}>
					<label htmlFor="in1">Предмет</label>
					<input placeholder='Введите предмет' onChange={Inp_Raspis} name='subject' type="text" id="in1"/>
					
				</div>
				<div className={styles.Raspisanie_Block_1}>
					<label htmlFor="in2">Преподаватель</label>
					<input placeholder='Введите преподавателя' onChange={Inp_Raspis} name='teacher' type="text" id="in2"/>
					
				</div>
				<div className={styles.Raspisanie_Block_1}>
					<label htmlFor="in3">День недели</label>
					<input placeholder='Введите день недели' onChange={Inp_Raspis} name='weekday' type="text" id="in3"/>
					
				</div>
				<div className={styles.Raspisanie_Block_1}>
					<label htmlFor="in4">Время</label>
					<input placeholder='Введите время' onChange={Inp_Raspis} name='time' type="text" id="in4"/>
				</div>
				<div className={styles.Raspisanie_Block_2}>
					<button onClick={raspis_button}>Добавить</button>
				</div>
			</div>
			<div className={styles.Raspisanie_Block2}>
				{raspis_vivod.map(item =>(
					<div key={item.id_raspis} className={styles.Raspisanie_Block3}>
						<p>
							{item.subject}
						</p>
						<p>
							{item.teacher}
						</p>
						<p>
							{item.weekday}
						</p>
						<p>
							{item.time}
						</p>
						<button onClick={()=> raspisDelete(item.id_raspis)}>
							Удалить
						</button>
					</div>
				))}
			</div>
		</main>
	)
}

export default Raspisanie;
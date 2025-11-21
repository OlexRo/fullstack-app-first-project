import styles from './zapis.module.css';
import { useState, useEffect } from "react";
import axios from "axios";



function Zapis() {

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

	const zapis_na_zanat = (id_raspis, id_users) => {
        axios.post('http://localhost:3000/zapis', { id_raspis, id_users })
            .then(res => alert(res.data.message))
            .catch(error => console.log(error));
    };

	return (
		<main className={styles.Zapis_Wrapper}>
			<div className={styles.Zapis_Zagolovok}>
				<h1>Запись на занятие</h1>
			</div>
			{raspis_vivod.map(item => (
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
					<button 
						onClick={() => zapis_na_zanat(item.id_raspis, item.id_user)}
					>
						Записаться
					</button>
				</div>
			))}
		</main>
	)
}

export default Zapis;
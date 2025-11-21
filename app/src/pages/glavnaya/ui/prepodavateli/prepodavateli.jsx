import React from 'react';
//Стили для Prepodavateli
import styles from './prepodavateli.module.css'
//Картинки
import prepod_1 from '../../../../assets/img/prepod_1.svg'
import prepod_2 from '../../../../assets/img/prepod_2.svg'
import prepod_3 from '../../../../assets/img/prepod_3.svg'
import prepod_4 from '../../../../assets/img/prepod_4.svg'

//Компоент главной старницы с информацией о преподавателях
function Prepodavateli() {
	return (
		<div className={styles.Prepodavateli_Wrapper}>
            <div className={styles.Prepodavateli_Zagolovok}>
                <h1>ЛУЧШИЕ ИЗ ЛУЧШИХ</h1>
                <p>Только квалифиицированные преподаватели</p>
            </div>
			<div className={styles.Prepodavateli_Blocki}>
				<div className={styles.Prepodavateli_Block}>
					<img src={prepod_1} alt='prepod_1' title='prepod_1'/>
					<p className={styles.fio}>Клименко Александра Яновна</p>
					<p>Высшее образование</p>
					<p>Опыт работы 8 лет</p>
					<p>Авторские методики</p>
				</div>
				<div className={styles.Prepodavateli_Block}>
					<img src={prepod_2} alt='prepod_2' title='prepod_2'/>
					<p className={styles.fio}>Самбурская Наталья Андреевна</p>
					<p>Высшее образование</p>
					<p>Опыт работы 4 года</p>
					<p>Индивидуальный подход</p>
				</div>
				<div className={styles.Prepodavateli_Block}>
					<img src={prepod_3} alt='prepod_3' title='prepod_3'/>
					<p className={styles.fio}>Грант Кирилл Денисович</p>
					<p>2 высших образования</p>
					<p>Опыт работы 6 лет</p>
					<p>Прогресс на первом занятии</p>
				</div>
				<div className={styles.Prepodavateli_Block}>
					<img src={prepod_4} alt='prepod_4' title='prepod_4'/>
					<p className={styles.fio}>Романенко Милена Алексеевна</p>
					<p>Высшее образование</p>
					<p>Опыт работы 11 лет</p>
					<p>Своя система мотивации</p>
				</div>
			</div>
		</div>
	);
}

export default Prepodavateli;
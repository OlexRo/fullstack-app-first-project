import React from 'react';
import styles from './zapis_na_zanyatie.module.css'
import {Link} from 'react-router-dom'
import glav_one from '../../../../assets/img/glav_one.svg'

function ZapisNaZanyatie() {
	return (
		<div className={styles.Zapis_Na_Zanyatie_Wrapper}>
			<img src={glav_one} alt='glav_one' title='glav_one'/>
			<div className={styles.Zapis_Na_Zanyatie_Block}>
				<h1>Создаем будущее вместе с вашим ребёнком</h1>
				<p>Мы делаем обучение увлекательным и интересным</p>
				<Link to='/zapis'>
					<button type='button'>
						Записаться на занятие
					</button>
				</Link>
			</div>
		</div>
	);
}

export default ZapisNaZanyatie;
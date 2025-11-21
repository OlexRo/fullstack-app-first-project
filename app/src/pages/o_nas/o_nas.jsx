import styles from './o_nas.module.css'
import o_nas from '../../assets/img/o_nas.svg'

function ONas() {
	return (
		<main className={styles.O_Nas_Wrapper}>
			<div className={styles.O_Nas_Zagolovok}>
				<h1>КТО МЫ И С ЧЕМ НАС ЕДЯТ</h1>
				<p>Информация о нас и контактные данные</p>
			</div>
			<div className={styles.O_Nas_Block}>
				<div className={styles.O_Nas_Block_1}>
					<h2>ВекторПро - это...</h2>
					<p>учреждение дополнительного образования, 
						где дети могут получать знания, навыки и 
						опыт в различных областях</p>
					<p>Нашей целью является развитие и воспитание
						детей, помощь им в раскрытии своего 
						потенциала и подготовка к успешной жизни 
						и учёбе</p>
				</div>
				<img src={o_nas} alt='o_nas' title='o_nas'/>
			</div>
		</main>
	)
}

export default ONas;
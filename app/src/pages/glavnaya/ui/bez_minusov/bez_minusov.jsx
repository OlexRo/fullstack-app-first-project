import React from 'react';
//Стили для ZapisNaZanyatie
import styles from './bez_minusov.module.css'
//Картинки
import glav_two from '../../../../assets/img/glav_two.svg'

//Компоент главной старницы с кнопкой для записи на занятие
function BezMinusov() {
	return (
		<div className={styles.Bez_Minusov_Wrapper}>
			<div className={styles.Bez_Minusov_Zagolovok}>
                <h1>#БЕЗ_МИНУСОВ</h1>
				<p>Плюсы нашего центра</p>
            </div>
			<div className={styles.Bez_Minusov_Block}>
				<ul>
                    <li>Развитие навыков и талантов</li>
                    <li>Общение и социализация</li>
                    <li>Поддержка и помощь от профессионалов</li>
                    <li>Развитие креативности и самовыражения</li>
                    <li>Подготовка к достижению больших успехов в учёбе</li>
                    <li>Возможность учиться чему-то новому и интересному</li>
                    <li>Безопасная и контролируемая обстановка</li>
                </ul>
                <img src={glav_two} alt='glav_two' title='glav_two'/>
			</div>
		</div>
	);
}

export default BezMinusov;
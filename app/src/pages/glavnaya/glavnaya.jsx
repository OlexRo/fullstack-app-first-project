//Компоненты для страницы
import BezMinusov from './ui/bez_minusov/bez_minusov.jsx';
import Prepodavateli from './ui/prepodavateli/prepodavateli.jsx';
import ZapisNaZanyatie from './ui/zapis_na_zanyatie/zapis_na_zanyatie.jsx';

//Страница Главная
function Glavnaya() {
	return (
		<main>
			<ZapisNaZanyatie/>
			<Prepodavateli/>
			<BezMinusov/>
		</main>
	)
}

export default Glavnaya;
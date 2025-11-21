import {useEffect, useState} from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom';
import styles from './blog.module.css'

function Blog() {

	const [blog, setBlog] = useState([]);
    useEffect(() => {
        axios.get(`http://localhost:3000/blog`)
            .then((res => {
					setBlog(res.data)
                }
            ))
            .catch((err) => {
                console.log(err)
            });
    }, []);

	//Функция поиска
	const [value, setValue] = useState('');
	const poisk = blog.filter(art => {
		return art.title.toLowerCase().includes(value.toLowerCase())
	})

	return (
		<main className={styles.Blog_Wrapper}>
			<div className={styles.Blog_Zagolovok}>
				<h1>ОТКРЫВАЯ МИР ЗНАНИЙ</h1>
				<p>Полезная информация в каждой статье</p>
				<label>
					<input
						type='text'
						placeholder='Поиск по статьям'
						className={styles.headerSearch}
						onChange={(e) => setValue(e.target.value)}
					/>
				</label>
			</div>
			<div className={styles.Blog_Block}>
				{poisk.map(item => (
					<Link key={item.id_blog_list} to={`/blog_list/${item.id_blog_list}`}>
						<div className={styles.Blog_Block_1}>
							<h2>{item.title}</h2>
						</div>
					</Link>
				))}
			</div>
		</main>
	)
}

export default Blog;
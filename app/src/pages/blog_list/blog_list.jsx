import axios from 'axios';
import {useParams} from 'react-router-dom';
import {useEffect, useState} from 'react';
import styles from './blog_list.module.css'

function BlogList() {

	const { id } = useParams();
    const [blog, setBlog] = useState([]);

    //Вывод страниц с описанием статей
    useEffect(() => {
        axios.get(`http://localhost:3000/blog/${id}`)
            .then(res =>
                setBlog(res.data)
            )
            .catch(error =>
                console.log(error)
            );
    }, [id]);

	return (
		<main className={styles.Blog_List_Wrapper}>
			{blog.map(item => (
				<>
					<div key={item.id_blog_list} className={styles.Blog_List_Zagolovok}>
						<h1>{item.title}</h1>
						<p>Полезная информация в каждой статье</p>
					</div>
					<div className={styles.Blog_List_Statya}>
						<p>{item.content}</p>
					</div>
				</>
			))}
		</main>
	)
}

export default BlogList;
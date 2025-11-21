const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');
const cookie = require('cookie-parser')
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cookie());
app.use(cors({
    origin: ['http://localhost:5173'],
    methods: ['POST', 'GET', 'PUT', 'DELETE'],
    credentials: true
}));

//Подколючение к БД
const db = mysql.createConnection({
    host: "localhost",
	user: "root",
	password: "",
	database: "mydb"
});

//Проверка подключения
db.connect((err) => {
	if(err) throw Error(err);
	console.log('База данных подключена');
})

//Регистрация
const salt = 13;
app.post('/regist', (req, res) => {
    const sql = "INSERT INTO users (name, login, password, role) VALUES (?, ?, ?, ?)";

    // Проверка наличия логина в базе данных
    db.query('SELECT * FROM users WHERE login = ?', [req.body.login], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ Error: "Ошибка проверки базы данных" });
        }
        if (results.length > 0) {
            return res.status(400).json({ Error: "Логин уже существует" });
        } else {
            // Хеширование пароля
            bcrypt.hash(req.body.password.toString(), salt, (err, hash) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ Error: "Ошибка хеширования пароля" });
                }
                // Вставка данных в базу данных
                const value = [
                    req.body.name,
                    req.body.login,
                    hash,
                    'Клиент'
                ];
                db.query(sql, value, (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ Error: "Ошибка вставки данных в сервер" });
                    }
                    return res.status(200).json({ Status: "Успешно" });
                });
            });
        }
    });
});

//Авторизация
app.post('/login', (req, res) => {
const sql = 'SELECT * FROM users WHERE login = ?';
db.query(sql, [req.body.login, 
                req.body.name, 
                req.body.role, 
                req.body.id_users, 
                req.body.surname,
                req.body.patronymic,
                req.body.birthday,
                req.body.phone,
                req.body.mail], (err, data) => {
    if(err) return res.json({Error: "Ошибка авторизации на сервере"});
    if(data.length > 0 ) {
        bcrypt.compare(req.body.password.toString(), data[0].password, (err, response) => {
            if(err) return res.json({Error: "Ошибка хеширования пароля"});    
            if(response) {
                console.log(123)
                const login = data[0].login;
                const name = data[0].name;
                const role = data[0].role;
                const id_users = data[0].id_users;

                const surname = data[0].surname;
                const patronymic = data[0].patronymic;
                const birthday = data[0].birthday;
                const phone = data[0].phone;
                const mail = data[0].mail;

                const token = jwt.sign({login, name, role, id_users, surname, patronymic, birthday, phone, mail}, 'secret', {expiresIn: '1d'});
                res.cookie('token', token);
                if(data[0].role === 'Клиент') {
                    console.log(data[0].id_users)
                    return res.json({Status: "Клиент"});
                }
                if (data[0].role === 'Администратор') {
                    return res.json({Status: "Администратор"});
                }
            }
            else {
                return res.json({Error: "Пароль не совпадает"});
            }
        })
    } else {
        return res.json({Error: "Логин не сущесвтует"});
    }
    });
});

//Верификация
const User = (req, res, next) => {
    const token = req.cookies.token;
    if(!token)  {
        return res.json({Error: "Вы не аторезированны"});
    } else {
        jwt.verify(token, 'secret', (err, dec) => {
            if(err) {
                return res.json({Error: "Токен не подходит"});
            } else {
                req.login = dec.login;
                req.name = dec.name;
                req.role = dec.role;
                req.id_users = dec.id_users;
                req.surname = dec.surname;
                req.patronymic = dec.patronymic
                req.birthday = dec.birthday;
                req.phone = dec.phone;
                req.mail = dec.mail;
                next();
            }
        })
    }
};

//Получение данных при регистрации
app.get('/', User, (req, res) => {
    return res.json({Status: "Успешно",
        login: req.login,
        name: req.name,
        role: req.role,
        id_users: req.id_users,
        surname: req.surname,
        patronymic: req.patronymic,
        birthday: req.birthday,
        phone: req.phone,
        mail: req.mail
    });
});

//Выход из ЛК
app.post('/end', (req, res) => {
    res.clearCookie('token');
    console.log(res.clearCookie('token'))
    return res.json({ Status: "Вы вышли"});
});

//Обновление ЛК
app.put('/LK/:id', (req, res) => {
    const articleID = req.params.id;
    const article = "UPDATE users SET name = ?, surname = ?, patronymic = ?, birthday = ?, phone = ?, mail = ?  WHERE id_users = ?";
    const val = [
        req.body.name,
        req.body.surname,
        req.body.patronymic,
        req.body.birthday,
        req.body.phone,
        req.body.mail
    ];
    db.query(article, [...val, articleID], (err, results) => {
        if (err) {console.log(err)}
        res.json(results);
    });
});

//Добавление статаей в БД
app.post('/blog', User, (req, res) => {
    const art = "INSERT INTO blog_list (title, content, name, users_id_users) VALUES (?)";
    const nameAuthor = req.name;
    const UserIdUser = req.id_users;
    const val = [
        req.body.title,
        req.body.content,
        req.body.name = nameAuthor,
        req.body.users_id_users = UserIdUser,
    ];
    db.query(art, [val], (err, data) => {
        if(err) return res.json(err);
        return res.json('Статья была создана');
    });
    console.log(val);
});

//Вывод статей на экран
app.get('/blog', (req, res) => {
    const user = "SELECT * FROM blog_list";
    db.query(user, (err, data) => {
        if(err) return res.json(err);
        return res.json(data);
    });
});

//Страница статьи
app.get('/blog/:id', (req, res) => {
    const itemId = req.params.id
    const query = `SELECT * FROM blog_list WHERE id_blog_list = ${itemId}`
    db.query(query, (err, results) => {
        if (err) {console.log(err)}
        res.json(results);
    });
});

//Добавление расписания
app.post('/raspis', User, (req, res) => {
    const art = "INSERT INTO Raspisanie (subject, teacher, weekday, time) VALUES (?)";
    const val = [
        req.body.subject,
        req.body.teacher,
        req.body.weekday,
        req.body.time,
    ];
    db.query(art, [val], (err, data) => {
        if(err) return res.json(err);
        return res.json('Расписание добавленно');
    });
    console.log(val);
});

//Вывод расписания
app.get('/raspis', (req, res) => {
    const query = `SELECT * FROM Raspisanie`
    db.query(query, (err, results) => {
        if (err) {console.log(err)}
        res.json(results);
    });
});

//Удаление расписание
app.delete('/raspis/:id', (req, res) =>{
    const raspisID = req.params.id;
    
    // Удаление связанных записей из таблицы zapis
    const deleteZapis = 'DELETE FROM zapis WHERE id_raspis = ?';
    db.query(deleteZapis, [raspisID], (err, results) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Ошибка сервера' });
        }
        
        // Удаление записи из таблицы Raspisanie
        const deleteRaspisanie = 'DELETE FROM Raspisanie WHERE id_raspis = ?';
        db.query(deleteRaspisanie, [raspisID], (err, results) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ error: 'Ошибка сервера' });
            }
            
            return res.json(results);
        });
    });
});

//Запись к преподавтелю
app.post('/zapis', User, (req, res) => {
    const id_users = req.id_users;
    const id_raspis = req.body.id_raspis;

    // Проверка на дубликат записи 
    db.query('SELECT * FROM zapis WHERE id_raspis = ? AND id_users = ?', [id_raspis, id_users], (error, results) => {
        if (error) {
            console.error(error);
            return res.status(500).json({ message: 'Ошибка базы данных' });
        }

        if (results.length > 0) {
            return res.status(400).json({ message: 'Вы уже записаны на это занятие' });
        } else {
            // Вставка новой записи
            db.query('INSERT INTO zapis (id_users, id_raspis) VALUES (?, ?)', [id_users, id_raspis], (error, results) => {
                if (error) {
                    console.error(error);
                    return res.status(500).json({ message: 'Ошибка записи на занятие' });
                }
                res.status(200).json({ message: 'Вы успешно записались на занятие' });
            });
        }
    });
});

//Вывод записи пользователя
app.get('/zapis', User, (req, res) => {
    const id_users  = req.id_users;
    const sql2 = "SELECT p.* FROM Raspisanie p JOIN zapis fp ON p.id_raspis = fp.id_raspis WHERE fp.id_users = ?"
    db.query(sql2, [id_users], (err, results) => {
        if (err) {console.log(err)}
        return res.json(results)
    });
});

app.get('/zapis_admin', User, (req, res) => {
    const sql2 = `
        SELECT p.*, u.name, u.login, u.password, u.surname, u.patronymic, u.birthday, u.phone, u.mail 
        FROM Raspisanie p 
        JOIN zapis fp ON p.id_raspis = fp.id_raspis
        JOIN Users u ON fp.id_users = u.id_users
    `;

    db.query(sql2, (err, results) => {
        if (err) {
            console.log(err);
        }
        return res.json(results);
    });
});

//Проверка запуска сервера на node
app.listen(3000, () => {
    console.log('Сервер на порте 3000 запущен');
});
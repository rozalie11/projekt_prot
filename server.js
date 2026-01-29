const express = require("express");
const app = express();

app.use(express.json());
let users = [];

app.post("/auth/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Musisz podać username i password",
    });
  }

  const existingUser = users.find((u) => u.username === username);

  if (existingUser) {
    return res.status(409).json({
      message: "Użytkownik już istnieje",
    });
  }

  const newUser = {
    id: users.length + 1,
    username,
    password,
  };

  users.push(newUser);

  res.status(201).json({
    message: "Użytkownik zarejestrowany!",
    user: newUser,
  });
});

app.post("/auth/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      message: "Musisz podać username i password",
    });
  }
    const user = users.find((u)=> u.username === username);

    if (!user) {
        return res.status(404).json({
            message: "Użytkownik nie znaleziony",
        });
    }

    if (user.password !== password) {
        return res.status(401).json({
            message: "Niepoprawne hasło",
        });
    }
    res.json({
        message: "Zalogowano pomyślnie",
        user: {
            id: user.id,
            username: user.username,
        }
    });
});
app.get("/users", (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log("Serwer działa na http://localhost:3000");
});

let express = require('express');
let app = express();
// let hbs = require("hbs");
let express_hbs = require("express-handlebars");
let cookieParser = require("cookie-parser")
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));

let secret = "secret_key";
app.use(cookieParser(secret));

let hbsEngine = express_hbs.create({
    partialsDir: "views/partials",
    layoutsDir: "views/layouts", 
    defaultLayout: "base",
    extname: "hbs"
})

app.engine("hbs", hbsEngine.engine);
app.set("view engine", "hbs");

app.get("/", (req, res) => {
    res.render("index", {
        username: req.cookies.username,
        authorized: req.cookies.authorized
    });
});

app.get("/login", (req, res) => {
    if (req.cookies.authorized) {
        res.redirect("/");
    } else {
        res.render("login");
    }
});

app.post("/login", (req, res) => {
    if (req.body.submit) {
        res.cookie('authorized', true);
        res.cookie('username', req.body.username);
        res.redirect("/");
    } else {
        res.redirect("/login");
    }
})

app.use((req, res) => {
    res.status(404).send("Странички нет!!!!!")
});

app.listen(port, () => {
    console.log("Сервер запущен на http://localhost:3000");
});
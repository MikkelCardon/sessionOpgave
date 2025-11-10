import express from 'express'
import session from 'express-session'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'

import router,{items} from './routes/router.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 8080

app.use(express.json())
app.use(express.static('static'))
app.use(morgan('tiny'))
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false,
}));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.use((req, res, next) => {
  if (!req.session.kurv) req.session.kurv = {}
  next();
})
app.use('/indkoebskurv', router)


app.get('/home', (req, res) => {
    console.log("Render index.pug");
    
    res.render("index", { title: "Home Page", fruits: items, cart: req.session.kurv });
});

app.get("/items", (req, res) => {
    res.json(items)
})

app.listen(PORT, () => {
  console.log('SERVER IS RUNNING ON PORT', PORT)
});

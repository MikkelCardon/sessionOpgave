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

app.use('/indkoebskurv', router)

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static', 'index.html'))
});

app.get("/items", (req, res) => {
    res.json(items)
})

app.listen(PORT, () => {
  console.log('SERVER IS RUNNING ON PORT', PORT)
});

const express = require('express');
const cors = require('cors');
const multer = require('multer')
const bodyParser = require('body-parser');
const connectDB = require('./configDB/connectDB');
const { default: mongoose } = require('mongoose');

const app = express();
app.use(cors());
app.use('/files', express.static('files'))

//dotenv Imports
require('dotenv').config();
const PORT = process.env.PORT;
const MONGODB_URL = process.env.MONGODB_URL;

//mongoDD Connection
connectDB(MONGODB_URL);

/* Middlewares*/
app.use(express.json());
app.use(bodyParser.json());

//---------Multure-----------
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './files')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now()
        cb(null, uniqueSuffix + file.originalname)
    }
})


const pdfSchema = require('./Model/pdfDetailsSchema')
const upload = multer({ storage: storage })

app.post('/upload-files', upload.single('file'), async (req, res) => {
    console.log(req.file); // Logs the uploaded file info

    const title = req.body.title;
    const fileName = req.file.filename;

    try {
        await pdfSchema.create({ title: title, pdf: fileName });
        res.send({ status: 'ok', message: 'File uploaded and saved successfully' });
    } catch (error) {
        console.error('Error saving file to database:', error);
        res.status(500).json({ status: 'error', message: 'Failed to save file', error });
    }
});

app.get('/get-files', async (req, res) => {
    try {
        const data = await pdfSchema.find({});
        res.send({ status: 'ok', data });
    } catch (error) {
        console.error('Error fetching files:', error);
        res.status(500).json({ status: 'error', message: 'Failed to retrieve files', error });
    }
});



app.get('/', async (req, res) => {
    res.send(
        'Success....'
    )
})

app.listen(PORT, () => {
    console.log(`Server is running on localhost : ${PORT}`);
})
const express = require("express")
const multer = require("multer")
const cors = require("cors")
const fs = require("fs")
const path = require("path")

const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;

const uploaders = path.join(__dirname, 'uploads');
if(!fs.existsSync(uploaders)){
    fs.mkdirSync(uploaders);
}

app.use('/uploads', express.static(uploaders));

const storage = multer.diskStorage({
    destination:(req, file, cb) => cb(null, 'uploads'),
    filename:(req, file, cb) => cb(null, Date.now()+ '-'+file.originalname),
});

const upload = multer({storage});

app.post('/upload', upload.single('file'), (req, res) =>{
    res.json({
        file:req.file.filename,
        url: `http://localhost:${PORT}/uploads/${req.file.filename}`,
        message:'Image upload sucessfully',
    });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))

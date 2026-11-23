const express = require('express');
const app = express();
app.use(express.json());
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });        
const storage = multer.memoryStorage();
app.post('/upload', upload.single('file'), (req, res) => {
    const file = req.file;
    console.log(file);
    res.send('File uploaded ');
});
app.listen(3012, () => {
    console.log('Server running on port 3012');
} );          


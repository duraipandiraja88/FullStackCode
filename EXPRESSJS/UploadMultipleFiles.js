const express = require('express');
const app = express();
app.use(express.json());
const multer = require('multer');

const uploadmultiplefiles = multer({ dest: 'uploads/' });
app.post('/file/upload', uploadmultiplefiles.any(), (req, res) => {
    const files = req.files;
    console.log(files);
    res.send('Files uploaded');
});
app.listen(3013, () => {
    console.log('Server running on port 3013');
});

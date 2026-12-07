const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "media/")
    },

    filename: (req, file, cb) => {
        const uniquename = Date.now() + path.extname(file.originalname);
        cb(null, uniquename);
    },
});



const upload = multer({ storage });

module.exports = upload 
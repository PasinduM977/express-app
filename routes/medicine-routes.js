const express = require('express')
const router=express.Router();

const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: function (req, file, cb) {
    // Generate new filename: timestamp + random number + extension
    const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

const upload = multer({ storage: storage });


const{saveMedicine,
    getMedicineById,
    updateMedicine,
    deleteMedicine,
    getAllMedicine,
    saveFile}=require('../controller/medicine-controller')

    router.get('/',getAllMedicine)
    router.get('/get-by-id/:id',getMedicineById)
    router.post('/',saveMedicine)
    router.delete('/:id',deleteMedicine)
    router.put('/:id',updateMedicine)
    router.post('/savefile',upload.single('filename1'),saveFile)

    module.exports=router;
const express = require('express');
const multer = require('multer');//multer is a middleware for handling file uploads and it is used to upload files to the server or create a temporary file in the memory
const StudentController = require('../controllers/StudentController');
const router = express.Router();
const upload = multer({
    storage:multer.diskStorage({}),
    limits:{fileSize:10*1024*1024},
})
router.post('/add/student',upload.single('selectImage'), (req, res) => {
    StudentController.addStudent(req, res);
})
router.get('/edit/student/page/:_id', (req, res) => {
    StudentController.openEditPage(req, res);
})
router.get('/delete/student/:_id', (req, res) => {
    StudentController.deleteStudent(req, res);
})
router.post('/edit/student/:_id',(req,res)=>{
    StudentController.editStudent(req, res);
})
module.exports = router;

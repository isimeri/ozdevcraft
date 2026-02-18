const {Router} = require('express');
const router = Router();
const path = require('node:path')
const multer = require('multer');
const {isAuth, isGuest} = require("../middleware/auth.js");

const {projectsGet, singleProjectGet, projectsPost, projectsPut, projectsDelete, projectsGetRecent} = require('../controllers/projectsController.js');

// Configure multer storage
const storage = multer.diskStorage({
  destination: './uploads/images/',
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  }
});

const upload = multer({ storage });

router.get('/', projectsGet);
router.get('/recent', projectsGetRecent);
router.get('/:id', singleProjectGet);
router.post('/', isAuth, upload.single('image'), projectsPost);
router.put('/:id/edit', isAuth, upload.single('image'), projectsPut);
router.delete('/:id/delete', isAuth, projectsDelete);


module.exports = router;
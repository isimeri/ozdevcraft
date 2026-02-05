const {Router} = require('express');
const router = Router();

const {projectsGet, singleProjectGet} = require('../controllers/projectsController.js');

router.get('/', projectsGet);
router.get('/:id', singleProjectGet);

module.exports = router;
const {Router} = require('express');
const router = Router();
const {errorsGet, frontendErrorPost, errorPut} = require('../controllers/errorsController.js');
const {isAuth, isGuest} = require("../middleware/auth.js");

router.get('/', isAuth, errorsGet);
// router.get('/:id', isAuth, singleErrorGet);
router.post('/', frontendErrorPost);
router.put('/:id/edit', isAuth, errorPut);
// router.delete('/:id/delete', isAuth, errorsDelete);


module.exports = router;
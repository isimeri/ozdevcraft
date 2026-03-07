const {Router} = require('express');
const router = Router();
const {errorsGet, frontendErrorPost} = require('../controllers/errorsController.js');


router.get('/', errorsGet);
// router.get('/:id', singleErrorGet);
router.post('/', frontendErrorPost);
// router.put('/:id/edit', errorsPut);
// router.delete('/:id/delete', errorsDelete);


module.exports = router;
const {Router} = require('express');
const router = Router();
const {contactsGet, contactsPost} = require('../controllers/contactsController.js');


router.get('/', contactsGet);
// router.get('/:id', singleErrorGet);
router.post('/', contactsPost);
// router.put('/:id/edit', contactsPut);
// router.delete('/:id/delete', contactsDelete);


module.exports = router;
const express = require('express');
const { getContacts, createContacts, getContact, updateContact, deleteContact } = require('../controllers/myContactsControllers');
const validateToken = require('../middleware/validateTokenHandler');
const router = express.Router();

router.use(validateToken);

router.route('/').get(getContacts).post(createContacts)

router.route('/:id').get(getContact).put(updateContact).delete(deleteContact)

module.exports = router
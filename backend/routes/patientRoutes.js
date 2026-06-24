const express = require('express');
const router = express.Router();
// Import exactly what you defined above
const { getSystemState, registerPatient, callNext, resetQueue } = require('../controllers/patientController');

// Ensure the variables passed here are not undefined
router.get('/state', getSystemState);
router.post('/register', registerPatient);
router.post('/next', callNext);
router.post('/reset', resetQueue);

module.exports = router;
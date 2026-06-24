const express = require("express");
const router = express.Router();

router.get("/state", (req, res) => {
  res.json({
    success: true,
    currentToken: null,
    totalPatients: 0,
    waitingPatients: [],
    completedPatients: [],
    averageConsultationTime: 15
  });
});

module.exports = router;
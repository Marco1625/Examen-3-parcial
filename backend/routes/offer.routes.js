const { Router } = require("express");
const { createOffer, getAvailableOffers } = require("../controllers/offer.controller");

const router = Router();

router.post("/", createOffer);
router.get("/", getAvailableOffers);

module.exports = router;

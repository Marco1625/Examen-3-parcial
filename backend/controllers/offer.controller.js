const { Offer } = require("../models");
const generateOfferCode = require("../utils/generateOfferCode");

const createOffer = async (req, res) => {
  try {
    const { name, discountPercentage } = req.body;

    if (typeof name !== "string" || name.trim().length === 0 || name.trim().length > 255) {
      return res.status(400).json({
        message: "El nombre es obligatorio y debe tener entre 1 y 255 caracteres.",
      });
    }

    if (
      typeof discountPercentage !== "number" ||
      !Number.isInteger(discountPercentage) ||
      discountPercentage < 1 ||
      discountPercentage > 100
    ) {
      return res.status(400).json({
        message: "discountPercentage debe ser un número entero entre 1 y 100.",
      });
    }

    const cleanName = name.trim();
    const maxAttempts = 10;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const code = String(generateOfferCode()).padStart(6, "0");

        const offer = await Offer.create({
          name: cleanName,
          code,
          discountPercentage,
          isUsed: false,
        });

        return res.status(201).json({
          id: offer.id,
          name: offer.name,
          code: offer.code,
          discountPercentage: offer.discountPercentage,
          isUsed: offer.isUsed,
        });
      } catch (err) {
        if (err.name === "SequelizeUniqueConstraintError") {
          continue;
        }
        throw err;
      }
    }

    return res.status(409).json({
      message: "No se pudo generar un código único para el cupón.",
    });
  } catch (error) {
    if (error.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: error.errors.map((e) => e.message).join(", "),
      });
    }
    return res.status(500).json({ message: "Error interno al crear la oferta." });
  }
};

const getAvailableOffers = async (req, res) => {
  try {
    const offers = await Offer.findAll({
      where: { isUsed: false },
      attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
      order: [["id", "ASC"]],
    });

    return res.status(200).json(offers);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener las ofertas disponibles." });
  }
};

module.exports = {
  createOffer,
  getAvailableOffers,
};

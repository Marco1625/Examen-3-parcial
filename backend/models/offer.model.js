const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Offer = sequelize.define(
    "Offer",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        set(value) {
          if (typeof value === "string") {
            this.setDataValue("name", value.trim());
          } else {
            this.setDataValue("name", value);
          }
        },
        validate: {
          notNull: { msg: "name is required" },
          notEmpty: { msg: "name cannot be empty" },
          len: {
            args: [1, 255],
            msg: "name must be between 1 and 255 characters",
          },
        },
      },
      code: {
        type: DataTypes.STRING(6),
        allowNull: false,
        unique: true,
        validate: {
          notNull: { msg: "code is required" },
          is: {
            args: /^[0-9]{6}$/,
            msg: "code must be 6 digits",
          },
        },
      },
      discountPercentage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          notNull: { msg: "discountPercentage is required" },
          isInt: { msg: "discountPercentage must be an integer" },
          min: { args: [1], msg: "discountPercentage must be at least 1" },
          max: { args: [100], msg: "discountPercentage must be at most 100" },
        },
      },
      isUsed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: "offers",
      timestamps: false,
    }
  );

  return Offer;
};

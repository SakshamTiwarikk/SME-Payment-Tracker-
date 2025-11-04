const CashEntry = require("../models/CashEntry");

// ✅ Create a new cash entry for the logged-in user
exports.createCash = async (req, res) => {
  try {
    const { amount, description, date } = req.body;

    const cash = new CashEntry({
      user: req.user.id,  // ✅ Corrected here
      amount,
      description,
      date,
    });

    await cash.save();
    res.status(201).json(cash);
  } catch (err) {
    console.error("❌ Error creating cash entry:", err.message);
    res.status(500).json({ error: "Cannot create cash entry" });
  }
};

// ✅ Get all cash entries for the logged-in user
exports.getAllCash = async (req, res) => {
  try {
    const cashList = await CashEntry.find({ user: req.user.id }).sort({
      date: -1,
    });
    res.status(200).json(cashList);
  } catch (err) {
    console.error("❌ Error fetching cash entries:", err.message);
    res.status(500).json({ error: "Cannot fetch cash entries" });
  }
};

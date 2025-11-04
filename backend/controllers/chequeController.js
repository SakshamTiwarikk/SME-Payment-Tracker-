const Cheque = require("../models/Cheque");

// ✅ Create cheque for logged-in user
exports.createCheque = async (req, res) => {
  try {
    const { chequeNumber, bankName, beneficiary, date, amount } = req.body;
    const cheque = new Cheque({
      user: req.user.id,  // ✅ Corrected
      chequeNumber,
      bankName,
      beneficiary,
      date,
      amount,
    });
    await cheque.save();
    res.status(201).json(cheque);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot create cheque" });
  }
};

// ✅ Get cheques for logged-in user
exports.getAllCheques = async (req, res) => {
  try {
    const cheques = await Cheque.find({ user: req.user.id });  // ✅ Corrected
    res.json(cheques);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot fetch cheques" });
  }
};

// ✅ Optional: Secure update only if cheque belongs to user (extra security)
exports.updateCheque = async (req, res) => {
  try {
    const cheque = await Cheque.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },  // ✅ Secures ownership
      req.body,
      { new: true }
    );
    if (!cheque) return res.status(404).json({ error: "Cheque not found" });
    res.json(cheque);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot update cheque" });
  }
};

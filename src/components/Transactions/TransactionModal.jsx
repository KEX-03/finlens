import { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { genId } from "../../utils/helpers";
import { useToast } from "../UI/Toast";
import { IconX } from "../UI/Icons";

const DEFAULTS = {
  desc:     "",
  amount:   "",
  type:     "expense",
  category: "Food",
  date:     new Date().toISOString().slice(0, 10),
};

export default function TransactionModal({ editTx, onClose }) {
  const { dispatch } = useApp();
  const toast = useToast();
  const [form, setForm] = useState(DEFAULTS);
  const [errors, setErrors] = useState({});

  // Populate if editing
  useEffect(() => {
    if (editTx) {
      setForm({
        desc:     editTx.desc,
        amount:   String(editTx.amount),
        type:     editTx.type,
        category: editTx.category,
        date:     editTx.date,
      });
    }
  }, [editTx]);

  const set = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  // Auto-set category type on type change
  const setType = (t) => {
    const defaultCat = t === "income" ? "Salary" : "Food";
    setForm((prev) => ({ ...prev, type: t, category: defaultCat }));
  };

  const validate = () => {
    const errs = {};
    if (!form.desc.trim())        errs.desc   = "Required";
    if (!form.amount || Number(form.amount) <= 0) errs.amount = "Enter a valid amount";
    if (!form.date)               errs.date   = "Required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    const tx = {
      id:       editTx ? editTx.id : genId(),
      desc:     form.desc.trim(),
      amount:   parseFloat(form.amount),
      type:     form.type,
      category: form.category,
      date:     form.date,
    };

    if (editTx) {
      dispatch({ type: "UPDATE_TRANSACTION", payload: tx });
      toast("Transaction updated", "success");
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload: tx });
      toast("Transaction added", "success");
    }
    onClose();
  };

  const filteredCats = CATEGORIES.filter((c) => c.type === form.type);

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">
            {editTx ? "Edit Transaction" : "New Transaction"}
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <IconX size={14} />
          </button>
        </div>

        {/* Type Toggle */}
        <div className="form-group">
          <label className="form-label">Type</label>
          <div style={{ display: "flex", gap: 8 }}>
            {["expense", "income"].map((t) => (
              <button
                key={t}
                className={`btn btn-sm${form.type === t ? (t === "income" ? " btn-primary" : " btn-danger") : " btn-ghost"}`}
                onClick={() => setType(t)}
                style={{ flex: 1, justifyContent: "center", textTransform: "capitalize" }}
              >
                {t === "income" ? "↑ Income" : "↓ Expense"}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            placeholder="e.g. Netflix subscription"
            value={form.desc}
            onChange={(e) => set("desc", e.target.value)}
          />
          {errors.desc && <div style={{ color: "var(--red)", fontSize: "0.75rem", marginTop: 4 }}>{errors.desc}</div>}
        </div>

        <div className="form-row-2">
          {/* Amount */}
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input
              className="form-input"
              type="number"
              placeholder="0"
              min="0"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
            />
            {errors.amount && <div style={{ color: "var(--red)", fontSize: "0.75rem", marginTop: 4 }}>{errors.amount}</div>}
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
            {errors.date && <div style={{ color: "var(--red)", fontSize: "0.75rem", marginTop: 4 }}>{errors.date}</div>}
          </div>
        </div>

        {/* Category */}
        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
          >
            {filteredCats.map((c) => (
              <option key={c.name} value={c.name}>
                {c.icon} {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>
            {editTx ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}

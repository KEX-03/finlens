import { useState } from "react";
import { useApp } from "../../context/AppContext";
import TransactionFilters from "./TransactionFilters";
import TransactionTable   from "./TransactionTable";
import TransactionModal   from "./TransactionModal";
import { IconPlus } from "../UI/Icons";
import { useFilteredTransactions } from "../../hooks/useFinanceData";

export default function Transactions() {
  const { state } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx,    setEditTx]    = useState(null);
  const filtered = useFilteredTransactions();
  const isAdmin  = state.role === "admin";

  const openAdd = () => { setEditTx(null); setModalOpen(true); };
  const openEdit = (tx) => { setEditTx(tx); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditTx(null); };

  return (
    <div className="anim-fade-in">
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 400 }}>
            All Transactions
          </h2>
          <p style={{ fontSize: "0.78rem", color: "var(--text2)", marginTop: 3 }}>
            {filtered.length} record{filtered.length !== 1 ? "s" : ""} found
          </p>
        </div>
        {isAdmin && (
          <button className="btn btn-primary" onClick={openAdd}>
            <IconPlus size={15} /> Add Transaction
          </button>
        )}
      </div>

      {/* Viewer notice */}
      {!isAdmin && (
        <div style={{
          background: "var(--blue-soft)",
          border: "1px solid rgba(96,165,250,0.2)",
          borderRadius: "var(--radius-sm)",
          padding: "10px 14px",
          marginBottom: 16,
          fontSize: "0.82rem",
          color: "var(--blue)",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          👁 You're in Viewer mode — transactions are read-only. Switch to Admin to add or edit.
        </div>
      )}

      <TransactionFilters />

      <div style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        overflow: "hidden",
      }}>
        <TransactionTable onEdit={openEdit} />
      </div>

      {modalOpen && (
        <TransactionModal editTx={editTx} onClose={closeModal} />
      )}
    </div>
  );
}

// src/components/ZakatSection.jsx
// "Your Zakat gives them breath": message, quick amount buttons,
// and a bank account card with tabs and copy buttons.

import { useState } from "react";
import { FaRegCopy, FaCheck, FaCircleCheck } from "react-icons/fa6";

// Bank details (exported so the Bank Details page can reuse them).
// TODO: replace every placeholder value with the real details.
export const banks = [
  {
    id: "mcb",
    tab: "MCB Islamic",
    name: "MCB Islamic Bank",
    branch: "Gulshan Ravi Branch",
    code: "159",
    title: "Riaz Mansoor Trust",
    account: "0000-0000000000",          // TODO real account number
    iban: "PK00MCIB0000000000000000",    // TODO real IBAN
    zakatEligible: true,
  },
  {
    id: "sindh",
    tab: "Sindh Bank",
    name: "Sindh Bank",
    branch: "Branch name",               // TODO
    code: "0000",                        // TODO
    title: "Riaz Mansoor Trust",
    account: "0000-0000000000",          // TODO
    iban: "PK00SIND0000000000000000",    // TODO
    zakatEligible: true,
  },
  {
    id: "islami",
    tab: "Bank Islami",
    name: "Bank Islami",
    branch: "Branch name",               // TODO
    code: "0000",                        // TODO
    title: "Riaz Mansoor Trust",
    account: "0000-0000000000",          // TODO
    iban: "PK00BKIP0000000000000000",    // TODO
    zakatEligible: true,
  },
];

// Quick amount buttons
const amounts = [1000, 5000, 10000, 25000];

export default function ZakatSection() {
  const [activeBank, setActiveBank] = useState(0);   // index of the selected bank tab
  const [amount, setAmount] = useState(null);        // selected quick amount
  const [copied, setCopied] = useState("");          // which field was just copied

  const bank = banks[activeBank];

  // Copy text to the clipboard and show "Copied!" for 2 seconds
  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  // One row of the card (label + value + copy button if copyKey is given)
  const Row = ({ label, value, copyKey }) => (
    <div className="bank-row">
      <div>
        <span className="bank-label">{label}</span>
        <strong className="bank-value">{value}</strong>
      </div>

      {copyKey && (
        <button
          className={`copy-btn ${copied === copyKey ? "done" : ""}`}
          onClick={() => handleCopy(copyKey, value)}
          aria-label={`Copy ${label}`}
        >
          {copied === copyKey ? (
            <><FaCheck /> Copied!</>
          ) : (
            <><FaRegCopy /> Copy</>
          )}
        </button>
      )}
    </div>
  );

  return (
    <section className="zakat" id="zakat">
      <div className="zakat-inner">
        {/* ===== Left side: message + quick amounts ===== */}
        <div className="zakat-text">
          <h2>Your Zakat gives them breath</h2>
          <p>
            Zakat, Sadaqah and donations fund free transfusions, medicines and
            testing for patients who could never afford them.
          </p>

          <p className="amount-title">Choose an amount</p>
          <div className="amount-list">
            {amounts.map((value) => (
              <button
                key={value}
                className={`amount-btn ${amount === value ? "active" : ""}`}
                onClick={() => setAmount(value)}
              >
                Rs {value.toLocaleString("en-US")}
              </button>
            ))}
          </div>

          {/* Shown after an amount is chosen */}
          {amount && (
            <p className="amount-note">
              Thank you! Please transfer <strong>Rs {amount.toLocaleString("en-US")}</strong> to
              any account shown here.
            </p>
          )}
        </div>

        {/* ===== Right side: bank account card ===== */}
        <div className="bank-card">
          {/* Tabs */}
          <div className="bank-tabs" role="tablist">
            {banks.map((b, i) => (
              <button
                key={b.id}
                role="tab"
                aria-selected={activeBank === i}
                className={activeBank === i ? "active" : ""}
                onClick={() => setActiveBank(i)}
              >
                {b.tab}
              </button>
            ))}
          </div>

          {/* Zakat eligible tag */}
          {bank.zakatEligible && (
            <span className="zakat-tag">
              <FaCircleCheck /> Zakat Eligible
            </span>
          )}

          <Row label="Bank" value={bank.name} />
          <Row label="Branch" value={`${bank.branch}, Code ${bank.code}`} />
          <Row label="Account Title" value={bank.title} />
          <Row label="Account No. (A/C)" value={bank.account} copyKey="account" />
          <Row label="IBAN" value={bank.iban} copyKey="iban" />
        </div>
      </div>
    </section>
  );
}
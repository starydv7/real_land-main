"use client";

import { AnimatePresence, motion } from "framer-motion";
import { type FormEvent, useEffect, useState } from "react";

interface ScheduleVisitModalProps {
  open: boolean;
  cityName: string;
  address: string;
  phone: string;
  onClose: () => void;
}

export default function ScheduleVisitModal({
  open,
  cityName,
  address,
  phone,
  onClose,
}: ScheduleVisitModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", date: "", message: "" });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="visit-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="visit-modal"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="visit-modal-title"
          >
            <button type="button" className="visit-modal-close" onClick={onClose} aria-label="Close">
              ✕
            </button>

            {submitted ? (
              <div className="visit-modal-success">
                <span className="visit-success-icon">✦</span>
                <h2 id="visit-modal-title">Visit Request Received</h2>
                <p>
                  Thank you, {form.name}. We&apos;ll contact you shortly to confirm your visit in {cityName}.
                </p>
                <button type="button" className="visit-submit-btn" onClick={onClose}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <p className="visit-modal-eyebrow">Schedule a Visit</p>
                <h2 id="visit-modal-title" className="visit-modal-title">
                  {cityName}
                </h2>

                <form className="visit-form" onSubmit={handleSubmit}>
                  <div className="visit-project-preview">
                    <p>
                      <strong>Site Office:</strong> {address}
                    </p>
                    <p>
                      <strong>Phone:</strong> {phone}
                    </p>
                  </div>

                  <label className="visit-field">
                    <span>Full Name</span>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Your name"
                      required
                    />
                  </label>

                  <label className="visit-field">
                    <span>Email</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="you@email.com"
                      required
                    />
                  </label>

                  <label className="visit-field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+91"
                      required
                    />
                  </label>

                  <label className="visit-field">
                    <span>Preferred Visit Date</span>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </label>

                  <label className="visit-field">
                    <span>Message (optional)</span>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      placeholder="Any specific questions or requests?"
                      rows={3}
                    />
                  </label>

                  <button type="submit" className="visit-submit-btn">
                    Submit Visit Request
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

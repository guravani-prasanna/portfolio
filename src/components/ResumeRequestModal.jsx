/**
 * ResumeRequestModal.jsx
 * ─────────────────────────────────────────────────────────────────
 * A premium, accessible modal that collects requester details
 * and sends a notification email to the owner via EmailJS.
 *
 * HOW IT WORKS:
 *  - No PDF is shared automatically
 *  - The form sends YOU an email with the requester's info
 *  - You then decide manually whether to share your resume
 *
 * SETUP (see .env.example for keys):
 *  1. npm install @emailjs/browser
 *  2. Create a free EmailJS account → emailjs.com
 *  3. Add a Gmail service → copy the Service ID
 *  4. Create an Email Template using these variables:
 *       {{from_name}}, {{from_email}}, {{company}},
 *       {{message}}, {{timestamp}}
 *  5. Copy Service ID, Template ID, Public Key → .env
 * ─────────────────────────────────────────────────────────────────
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { HiX, HiCheckCircle, HiExclamationCircle } from "react-icons/hi";
import { FiSend, FiUser, FiMail, FiBriefcase, FiMessageSquare } from "react-icons/fi";

/* ── ENV KEYS (set in .env file, never hardcode here) ─────────── */
const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

/* ── ANIMATION VARIANTS ────────────────────────────────────────── */
const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

const modalVariants = {
  hidden:  { opacity: 0, scale: 0.92, y: 32 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0, scale: 0.94, y: 20,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const successVariants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

/* ── INITIAL FORM STATE ─────────────────────────────────────────── */
const INITIAL_FORM = {
  name:    "",
  email:   "",
  company: "",
  message: "",
};

const INITIAL_ERRORS = {
  name:  "",
  email: "",
};

/* ── COMPONENT ──────────────────────────────────────────────────── */
const ResumeRequestModal = ({ isOpen, onClose }) => {
  const [form, setForm]         = useState(INITIAL_FORM);
  const [errors, setErrors]     = useState(INITIAL_ERRORS);
  const [status, setStatus]     = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const firstInputRef = useRef(null);
  const modalRef      = useRef(null);

  /* ── Lock body scroll while modal is open ─────────────────────── */
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Auto-focus first input for accessibility
      setTimeout(() => firstInputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* ── Escape key closes modal ──────────────────────────────────── */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  /* ── Reset form when modal closes ────────────────────────────── */
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setForm(INITIAL_FORM);
        setErrors(INITIAL_ERRORS);
        setStatus("idle");
        setErrorMsg("");
      }, 300); // wait for exit animation
    }
  }, [isOpen]);

  /* ── Click outside to close ──────────────────────────────────── */
  const handleBackdropClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  /* ── Field validation ─────────────────────────────────────────── */
  const validate = () => {
    const newErrors = { name: "", email: "" };
    let valid = true;

    if (!form.name.trim()) {
      newErrors.name = "Full name is required.";
      valid = false;
    }

    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  /* ── Handle input change ──────────────────────────────────────── */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear inline error as user types
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  /* ── Submit handler ───────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    const templateParams = {
      from_name:  form.name.trim(),
      from_email: form.email.trim(),
      company:    form.company.trim() || "Not provided",
      message:    form.message.trim() || "No message provided.",
      timestamp:  new Date().toLocaleString("en-IN", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone:  "Asia/Kolkata",
      }),
    };

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
      setStatus("success");
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg("Something went wrong. Please email me directly at prasannaguravani@gmail.com");
      setStatus("error");
    }
  };

  /* ── FIELD CONFIG (DRY rendering) ─────────────────────────────── */
  const fields = [
    {
      id: "name",
      label: "Full Name",
      type: "text",
      name: "name",
      placeholder: "Jane Smith",
      icon: <FiUser size={15} />,
      required: true,
      ref: firstInputRef,
    },
    {
      id: "email",
      label: "Email Address",
      type: "email",
      name: "email",
      placeholder: "jane@company.com",
      icon: <FiMail size={15} />,
      required: true,
    },
    {
      id: "company",
      label: "Company / Organization",
      type: "text",
      name: "company",
      placeholder: "Acme Corp (optional)",
      icon: <FiBriefcase size={15} />,
      required: false,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        /* ── BACKDROP ─────────────────────────────────────────── */
        <motion.div
          key="resume-modal-backdrop"
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6"
          style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={handleBackdropClick}
          aria-modal="true"
          role="dialog"
          aria-labelledby="modal-title"
        >
          {/* ── MODAL PANEL ───────────────────────────────────── */}
          <motion.div
            ref={modalRef}
            className="relative w-full max-w-lg rounded-3xl border border-white/8 shadow-2xl overflow-hidden"
            style={{ background: "linear-gradient(145deg, #0f0f1e 0%, #0a0a17 100%)" }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* TOP GLOW STRIP */}
            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, #7c3aed 40%, #06b6d4 60%, transparent)" }}
            />

            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-violet-500/60"
            >
              <HiX size={18} />
            </button>

            <div className="p-8 pt-7">
              {/* ── SUCCESS STATE ──────────────────────────────── */}
              {status === "success" ? (
                <motion.div
                  variants={successVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center text-center py-8 gap-5"
                >
                  <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <HiCheckCircle className="text-emerald-400 text-5xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Request Sent!</h3>
                    <p className="text-white/50 leading-relaxed text-sm">
                      Thanks, <span className="text-white/80 font-medium">{form.name || "there"}</span>!
                      I've received your request and will review it shortly.
                      If everything looks good, I'll send my resume to{" "}
                      <span className="text-violet-300">{form.email}</span> within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="btn-primary text-sm py-2.5 px-8"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                /* ── FORM STATE ────────────────────────────────── */
                <>
                  {/* HEADER */}
                  <div className="mb-7">
                    <p className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-2">
                      Resume Request
                    </p>
                    <h2
                      id="modal-title"
                      className="text-2xl font-extrabold text-white leading-snug"
                    >
                      Request My{" "}
                      <span
                        style={{
                          background: "linear-gradient(135deg,#a78bfa,#38bdf8)",
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        Resume
                      </span>
                    </h2>
                    <p className="text-white/40 text-sm mt-2 leading-relaxed">
                      Fill in your details and I'll personally review your request
                      and share my resume if it's a good fit.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    {/* ── TEXT FIELDS ────────────────────────────── */}
                    {fields.map((field) => (
                      <div key={field.id}>
                        <label
                          htmlFor={field.id}
                          className="flex items-center gap-1.5 text-xs font-mono text-white/50 mb-1.5"
                        >
                          {field.label}
                          {field.required && (
                            <span className="text-violet-400" aria-hidden="true">*</span>
                          )}
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none">
                            {field.icon}
                          </span>
                          <input
                            ref={field.ref}
                            id={field.id}
                            name={field.name}
                            type={field.type}
                            required={field.required}
                            value={form[field.name]}
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            aria-describedby={errors[field.name] ? `${field.id}-error` : undefined}
                            aria-invalid={!!errors[field.name]}
                            className={`w-full pl-9 pr-4 py-3 rounded-xl text-sm text-white placeholder-white/20 transition
                              bg-white/5 border focus:outline-none focus:ring-2 focus:ring-violet-500/50
                              ${errors[field.name]
                                ? "border-rose-500/60 bg-rose-500/5"
                                : "border-white/8 hover:border-white/15"
                              }`}
                          />
                        </div>
                        {/* INLINE ERROR */}
                        {errors[field.name] && (
                          <p
                            id={`${field.id}-error`}
                            role="alert"
                            className="flex items-center gap-1.5 text-rose-400 text-xs mt-1.5"
                          >
                            <HiExclamationCircle size={13} />
                            {errors[field.name]}
                          </p>
                        )}
                      </div>
                    ))}

                    {/* ── TEXTAREA ───────────────────────────────── */}
                    <div>
                      <label
                        htmlFor="message"
                        className="flex items-center gap-1.5 text-xs font-mono text-white/50 mb-1.5"
                      >
                        <FiMessageSquare size={13} />
                        Message
                        <span className="text-white/25 ml-1">(optional)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Briefly describe the role or opportunity..."
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 bg-white/5 border border-white/8 hover:border-white/15 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition resize-none"
                      />
                    </div>

                    {/* ── ERROR BANNER ───────────────────────────── */}
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-3 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-sm text-rose-300"
                      >
                        <HiExclamationCircle className="text-rose-400 mt-0.5 shrink-0" size={16} />
                        {errorMsg}
                      </motion.div>
                    )}

                    {/* ── ACTIONS ────────────────────────────────── */}
                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl text-sm font-medium text-white/50 hover:text-white border border-white/8 hover:border-white/20 hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-white/20"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-violet-500/60
                          ${status === "loading"
                            ? "opacity-70 cursor-not-allowed bg-violet-700"
                            : "bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 hover:shadow-lg hover:shadow-violet-500/25"
                          }`}
                        aria-live="polite"
                      >
                        {status === "loading" ? (
                          <>
                            <svg
                              className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            />
                            Sending…
                          </>
                        ) : (
                          <>
                            <FiSend size={14} />
                            Send Request
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-center text-xs text-white/20 pt-1">
                      Your details are only used to evaluate your request.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeRequestModal;

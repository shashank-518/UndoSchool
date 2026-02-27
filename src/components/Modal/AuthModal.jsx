import { useState, useEffect, useRef } from "react";
import Field from "./Field";
import validate from "../../utils/validate";
import StrengthBar from "./StrengthBar";
import SocialBtn from "./SocialBtn";

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = "login",
  dark,
}) {
  const [mode, setMode] = useState(initialMode);
  const [fields, setFields] = useState({
    name: "",
    identifier: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      // eslint-disable-next-line react-hooks/immutability
      reset();
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  function reset() {
    setFields({ name: "", identifier: "", password: "", confirm: "" });
    setErrors({});
    setSuccess(false);
    setSubmitting(false);
  }

  function switchMode(m) {
    setMode(m);
    reset();
  }

  function set(key) {
    return (e) => setFields((f) => ({ ...f, [key]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(mode, fields);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setSuccess(true);
    setTimeout(() => {
      onClose();
      reset();
    }, 1800);
  }

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes am-backdrop { from { opacity:0 } to { opacity:1 } }
        @keyframes am-slide    { from { opacity:0; transform: translateY(32px) scale(0.96) } to { opacity:1; transform: translateY(0) scale(1) } }
        @keyframes am-success  { 0%{transform:scale(0)}60%{transform:scale(1.2)}100%{transform:scale(1)} }
        .am-modal  { animation: am-slide 0.35s cubic-bezier(.34,1.56,.64,1) forwards; }
        .am-check  { animation: am-success 0.5s cubic-bezier(.34,1.56,.64,1) forwards; }
        .am-tab { transition: all 0.2s ease; border:none; cursor:pointer; font-family:Poppins; font-weight:700; font-size:14px; border-radius:10px; padding:9px 28px; }
        .am-submit { transition: all 0.2s cubic-bezier(.34,1.56,.64,1); }
        .am-submit:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(124,58,237,0.45); }
        .am-submit:active:not(:disabled) { transform: scale(0.97); }
      `}</style>

      
      <div
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1000,
          background: "rgba(0,0,0,0.55)",
          backdropFilter: "blur(6px)",
          animation: "am-backdrop 0.25s ease forwards",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        <div
          ref={modalRef}
          className="am-modal"
          style={{
            width: "100%",
            maxWidth: 440,
            borderRadius: 28,
            background: dark
              ? "linear-gradient(145deg,#1e1b4b,#1a1740)"
              : "white",
            border: `1.5px solid ${dark ? "rgba(139,92,246,0.25)" : "#ede9fe"}`,
            boxShadow: dark
              ? "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.15)"
              : "0 32px 80px rgba(124,58,237,0.18)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          
          <div
            style={{
              height: 4,
              background: "linear-gradient(90deg,#7c3aed,#ec4899,#f59e0b)",
            }}
          />

          
          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 10,
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "none",
              background: dark ? "rgba(255,255,255,0.08)" : "#f3f4f6",
              color: dark ? "#9ca3af" : "#6b7280",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = dark
                ? "rgba(255,255,255,0.15)"
                : "#e5e7eb")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = dark
                ? "rgba(255,255,255,0.08)"
                : "#f3f4f6")
            }
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div style={{ padding: "28px 32px 32px" }}>
           
            {success ? (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div
                  className="am-check"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                  }}
                >
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3
                  style={{
                    fontFamily: "Poppins",
                    fontSize: 20,
                    fontWeight: 700,
                    color: dark ? "#f3f4f6" : "#111827",
                    margin: "0 0 8px",
                  }}
                >
                  {mode === "login" ? "Welcome back! 🎉" : "You're all set! 🚀"}
                </h3>
                <p
                  style={{
                    fontFamily: "Poppins",
                    fontSize: 13,
                    color: dark ? "#9ca3af" : "#6b7280",
                    margin: 0,
                  }}
                >
                  {mode === "login"
                    ? "Logging you in..."
                    : "Account created successfully!"}
                </p>
              </div>
            ) : (
              <>
               
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 16,
                      margin: "0 auto 14px",
                      background: "linear-gradient(135deg,#7c3aed,#ec4899)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                    </svg>
                  </div>
                  <h2
                    style={{
                      fontFamily: "Poppins",
                      fontSize: 22,
                      fontWeight: 700,
                      margin: "0 0 4px",
                      color: dark ? "#f3f4f6" : "#111827",
                    }}
                  >
                    {mode === "login" ? "Welcome Back" : "Join UndoSchool"}
                  </h2>
                  <p
                    style={{
                      fontFamily: "Poppins",
                      fontSize: 13,
                      color: dark ? "#9ca3af" : "#6b7280",
                      margin: 0,
                    }}
                  >
                    {mode === "login"
                      ? "Sign in to continue learning"
                      : "Start your learning journey today"}
                  </p>
                </div>

                
                <div
                  style={{
                    display: "flex",
                    gap: 4,
                    padding: 4,
                    background: dark ? "rgba(255,255,255,0.06)" : "#f5f3ff",
                    borderRadius: 14,
                    marginBottom: 24,
                  }}
                >
                  {["login", "signup"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className="am-tab"
                      onClick={() => switchMode(m)}
                      style={{
                        flex: 1,
                        background:
                          mode === m
                            ? "linear-gradient(135deg,#7c3aed,#ec4899)"
                            : "transparent",
                        color:
                          mode === m ? "white" : dark ? "#9ca3af" : "#6b7280",
                        boxShadow:
                          mode === m
                            ? "0 4px 12px rgba(124,58,237,0.35)"
                            : "none",
                      }}
                    >
                      {m === "login" ? "Sign In" : "Sign Up"}
                    </button>
                  ))}
                </div>

                
                <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
                  <SocialBtn dark={dark}>
                    <svg width="16" height="16" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </SocialBtn>
                  <SocialBtn dark={dark}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill={dark ? "white" : "#1877F2"}
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </SocialBtn>
                </div>

               
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background: dark ? "rgba(255,255,255,0.08)" : "#f0f0f0",
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      color: dark ? "#6b7280" : "#9ca3af",
                      fontFamily: "Poppins",
                    }}
                  >
                    or continue with email
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 1,
                      background: dark ? "rgba(255,255,255,0.08)" : "#f0f0f0",
                    }}
                  />
                </div>

                
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{ display: "flex", flexDirection: "column", gap: 14 }}
                >
                  {mode === "signup" && (
                    <Field
                      label="Full Name"
                      value={fields.name}
                      onChange={set("name")}
                      placeholder="Aarav Sharma"
                      error={errors.name}
                      dark={dark}
                    />
                  )}

                  <Field
                    label="Email or Phone"
                    value={fields.identifier}
                    onChange={set("identifier")}
                    placeholder="you@example.com or 9876543210"
                    error={errors.identifier}
                    dark={dark}
                  />

                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 6 }}
                  >
                    <Field
                      label="Password"
                      type="password"
                      value={fields.password}
                      onChange={set("password")}
                      placeholder={
                        mode === "signup"
                          ? "Min 8 chars, 1 uppercase, 1 number"
                          : "Enter your password"
                      }
                      error={errors.password}
                      dark={dark}
                    />
                    {mode === "signup" && (
                      <StrengthBar password={fields.password} />
                    )}
                  </div>

                  {mode === "signup" && (
                    <Field
                      label="Confirm Password"
                      type="password"
                      value={fields.confirm}
                      onChange={set("confirm")}
                      placeholder="Repeat your password"
                      error={errors.confirm}
                      dark={dark}
                    />
                  )}

                  {mode === "login" && (
                    <div style={{ textAlign: "right", marginTop: -6 }}>
                      <button
                        type="button"
                        style={{
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          fontFamily: "Poppins",
                          fontSize: 12,
                          fontWeight: 600,
                          color: dark ? "#a78bfa" : "#7c3aed",
                        }}
                      >
                        Forgot password?
                      </button>
                    </div>
                  )}

                  
                  <button
                    type="submit"
                    disabled={submitting}
                    className="am-submit"
                    style={{
                      marginTop: 6,
                      padding: "13px 0",
                      borderRadius: 14,
                      border: "none",
                      background: submitting
                        ? dark
                          ? "rgba(124,58,237,0.4)"
                          : "#c4b5fd"
                        : "linear-gradient(90deg,#7c3aed,#ec4899)",
                      color: "white",
                      fontFamily: "Poppins",
                      fontWeight: 700,
                      fontSize: 15,
                      cursor: submitting ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                    }}
                  >
                    {submitting ? (
                      <>
                        <svg
                          style={{ animation: "spin 0.8s linear infinite" }}
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="2.5"
                        >
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        {mode === "login"
                          ? "Signing in..."
                          : "Creating account..."}
                      </>
                    ) : mode === "login" ? (
                      "Sign In →"
                    ) : (
                      "Create Account →"
                    )}
                  </button>

                  
                  <p
                    style={{
                      textAlign: "center",
                      fontFamily: "Poppins",
                      fontSize: 13,
                      margin: 0,
                      color: dark ? "#9ca3af" : "#6b7280",
                    }}
                  >
                    {mode === "login"
                      ? "Don't have an account? "
                      : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() =>
                        switchMode(mode === "login" ? "signup" : "login")
                      }
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "Poppins",
                        fontWeight: 700,
                        fontSize: 13,
                        color: dark ? "#a78bfa" : "#7c3aed",
                      }}
                    >
                      {mode === "login" ? "Sign up free" : "Sign in"}
                    </button>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`@keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }`}</style>
    </>
  );
}

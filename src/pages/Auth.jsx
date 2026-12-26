import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../context/Store";
import css from "../styles/auth.css?inline";

const getUsers = () => JSON.parse(localStorage.getItem("luxoraUsers")) || [];
const hash = async (text) => {
  const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
};

function Field({ label, icon, id, type = "text", ...props }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="input-wrapper">
        <i className={icon} />
        <input id={id} name={id} type={shown ? "text" : type} required {...props} />
        {type === "password" && (
          <button type="button" className="toggle-password" aria-label="Show password" onClick={() => setShown(!shown)}>
            <i className={shown ? "fa-solid fa-eye-slash" : "fa-regular fa-eye"} />
          </button>
        )}
      </div>
    </div>
  );
}

function AuthShell({ side, title, text, eyebrow, heading, sub, onSubmit, message, button, children, switchText }) {
  return (
    <section className="auth-section"><style>{css}</style><div className="auth-container">
      <div className="auth-image login-image"><div className="auth-image-content"><span>{side}</span><h2>{title}</h2><p>{text}</p></div></div>
      <div className="auth-form-container">
        <div className="auth-form-header"><span className="auth-eyebrow">{eyebrow}</span><h1>{heading}</h1><p>{sub}</p></div>
        <form className="auth-form" onSubmit={onSubmit}>
          {children}
          <p className={`auth-message ${message.type}`} style={{ display: message.text ? "block" : "none" }}>{message.text}</p>
          <button type="submit" className="auth-submit-btn">{button} <i className="fa-solid fa-arrow-right" /></button>
        </form>
        <div className="auth-switch"><p>{switchText}</p></div>
        <Link to="/" className="back-home"><i className="fa-solid fa-arrow-left" /> Back to Home</Link>
      </div>
    </div></section>
  );
}

export function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [message, setMessage] = useState({ text: "", type: "" });
  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const email = data.get("loginEmail").trim().toLowerCase();
    const user = getUsers().find((u) => u.email === email);
    try {
      if (!user || (await hash(data.get("loginPassword"))) !== user.password)
        return setMessage({ text: "Email or password is incorrect.", type: "error" });
      login({ id: user.id, name: user.name, email: user.email }, data.has("rememberMe"));
      navigate(state?.from || "/");
    } catch {
      setMessage({ text: "Something went wrong. Please try again.", type: "error" });
    }
  };
  return (
    <AuthShell side="WELCOME BACK" title="Discover Your Style." text="Sign in to explore our exclusive collection and enjoy a personalized shopping experience."
      eyebrow="YOUR ACCOUNT" heading="Welcome Back" sub="Please enter your details to sign in." onSubmit={submit} message={message} button="Sign In"
      switchText={<>Don&apos;t have an account? <Link to="/signup" state={state}>Create Account</Link></>}>
      <Field label="Email Address" icon="fa-regular fa-envelope" id="loginEmail" type="email" placeholder="Enter your email" />
      <Field label="Password" icon="fa-solid fa-lock" id="loginPassword" type="password" placeholder="Enter your password" />
      <div className="form-options">
        <label className="remember-label"><input type="checkbox" name="rememberMe" /><span>Remember me</span></label>
        <a href="#" className="forgot-password" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
      </div>
    </AuthShell>
  );
}

export function Signup() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [message, setMessage] = useState({ text: "", type: "" });
  const submit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const email = data.get("signupEmail").trim().toLowerCase();
    const password = data.get("signupPassword");
    const fail = (text) => setMessage({ text, type: "error" });
    if (password !== data.get("confirmPassword")) return fail("Passwords do not match.");
    if (getUsers().some((u) => u.email === email)) return fail("This email is already registered.");
    try {
      const user = { id: Date.now(), name: data.get("signupName").trim(), email, password: await hash(password) };
      localStorage.setItem("luxoraUsers", JSON.stringify([...getUsers(), user]));
      setMessage({ text: "Account created successfully! Redirecting to login...", type: "success" });
      setTimeout(() => navigate("/login", { state }), 1500);
    } catch {
      fail("Something went wrong. Please try again.");
    }
  };
  return (
    <AuthShell side="JOIN LUXORA" title="Style Starts Here." text="Create your account and discover a world of premium products and exclusive offers."
      eyebrow="GET STARTED" heading="Create Account" sub="Fill in your details to create your LUXORA account." onSubmit={submit} message={message} button="Create Account"
      switchText={<>Already have an account? <Link to="/login" state={state}>Sign In</Link></>}>
      <Field label="Full Name" icon="fa-regular fa-user" id="signupName" placeholder="Enter your full name" minLength="3" />
      <Field label="Email Address" icon="fa-regular fa-envelope" id="signupEmail" type="email" placeholder="Enter your email" />
      <Field label="Password" icon="fa-solid fa-lock" id="signupPassword" type="password" placeholder="Create a password" minLength="8" />
      <Field label="Confirm Password" icon="fa-solid fa-lock" id="confirmPassword" type="password" placeholder="Confirm your password" minLength="8" />
      <div className="form-options"><label className="remember-label"><input type="checkbox" required /><span>I agree to the Terms & Conditions</span></label></div>
    </AuthShell>
  );
}

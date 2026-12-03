import { useState } from "react";
import { apiRequest } from "../api.js";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setStatus("");
    try {
      const result = await apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify(form)
      });
      setStatus(result.message);
      setForm(initialForm);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section-wrap section">
      <p className="eyebrow">LET'S CONNECT</p>
      <h2 className="section-title">Contact <span>Me</span></h2>
      <p className="contact-intro">Have a project or opportunity in mind? Send me a message.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required maxLength="100" />
          <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required maxLength="254" />
        </div>
        <input name="subject" placeholder="Subject (optional)" value={form.subject} onChange={handleChange} maxLength="150" />
        <textarea name="message" placeholder="Your message" value={form.message} onChange={handleChange} required maxLength="5000" rows="6" />
        <button className="button" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Message"}</button>
        {status && <p className="form-status" role="status">{status}</p>}
      </form>
    </section>
  );
}

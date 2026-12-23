import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { CONTACT_EMAIL, PHONE_DISPLAY, SOCIALS, WHATSAPP_NUMBER } from '../data/site';
import Pane from './Pane';
import SectionHeading from './SectionHeading';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [openedApp, setOpenedApp] = useState('');

  const handleChange = (e) => {
    setOpenedApp('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    const message = `Hi, I'm ${formData.name}.\n\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    // The page can't tell whether the message was sent, so keep what the visitor typed.
    setOpenedApp('WhatsApp');
  };

  const handleEmail = (e) => {
    e.preventDefault();
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      '',
      'Message:',
      formData.message.replace(/\r?\n/g, '\r\n')
    ].join('\r\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpenedApp('your email app');
  };

  const isIncomplete = !formData.name || !formData.email || !formData.message;

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading command="./contact.sh" title="Get In Touch" subtitle="Let's work together" />
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-8">
          <Pane title="contact.txt" className="px-5 py-8 md:px-8">
            <h3 className="mb-5 font-display text-xl font-semibold text-accent">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <FiMail aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                <a href={`mailto:${CONTACT_EMAIL}`} className="min-w-0 break-words hover:text-accent">{CONTACT_EMAIL}</a>
              </li>
              <li className="flex items-center gap-4">
                <FiPhone aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                <span>{PHONE_DISPLAY}</span>
              </li>
              <li className="flex items-center gap-4">
                <FiMapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
                <span>Ghana, Accra</span>
              </li>
            </ul>
            <h4 className="mt-10 mb-4 font-display text-lg font-semibold text-accent">Follow Me</h4>
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center border border-line transition-colors hover:border-accent hover:text-accent"
                >
                  <social.Icon aria-hidden="true" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </Pane>
          <Pane title="new message" className="px-5 py-8 md:px-8">
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1 block text-accent">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-accent">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-accent">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="field resize-none"
                ></textarea>
              </div>
              <div className="flex flex-col gap-4 lg:flex-row">
                <button onClick={handleWhatsApp} disabled={isIncomplete} className="btn btn-solid flex-1">
                  <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                  Send via WhatsApp
                </button>
                <button onClick={handleEmail} disabled={isIncomplete} className="btn flex-1">
                  <FiMail aria-hidden="true" className="h-5 w-5" />
                  Send via Email
                </button>
              </div>
              <p role="status" className="text-dim">
                {openedApp && `Press send in ${openedApp} to finish. If it didn't open, email ${CONTACT_EMAIL} directly. Your message is still here to copy.`}
              </p>
            </form>
          </Pane>
        </div>
      </div>
    </section>
  );
};

export default Contact;

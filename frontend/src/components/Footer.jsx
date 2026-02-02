import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { mockData } from '../data/mock';
import { toast } from 'sonner';

const Footer = () => {
  const { contact } = mockData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    console.log('Form submitted:', formData);
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <footer id="contact" className="bg-[rgb(26,28,30)] border-t border-[rgb(63,63,63)]">
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 mb-16">
          {/* Left - Contact Form */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Get In <span className="text-[rgb(218,255,1)]">Touch</span>
            </h3>
            <p className="text-[rgb(161,161,170)] mb-8">
              Let's discuss your project and bring your vision to life
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full bg-[rgb(17,17,19)] border-2 border-[rgb(63,63,63)] rounded-xl px-6 py-4 text-white placeholder-[rgb(161,161,170)] focus:outline-none focus:border-[rgb(218,255,1)] transition-colors duration-200"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  className="w-full bg-[rgb(17,17,19)] border-2 border-[rgb(63,63,63)] rounded-xl px-6 py-4 text-white placeholder-[rgb(161,161,170)] focus:outline-none focus:border-[rgb(218,255,1)] transition-colors duration-200"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  required
                  rows="5"
                  className="w-full bg-[rgb(17,17,19)] border-2 border-[rgb(63,63,63)] rounded-xl px-6 py-4 text-white placeholder-[rgb(161,161,170)] focus:outline-none focus:border-[rgb(218,255,1)] transition-colors duration-200 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="group w-full bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-8 py-4 rounded-xl font-semibold hover:bg-[rgb(166,190,21)] transition-all duration-200 flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="group-hover:translate-x-1 transition-transform duration-200" size={20} />
              </button>
            </form>
          </div>

          {/* Right - Contact Info & About */}
          <div>
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                Growth<span className="text-[rgb(218,255,1)]">Wave</span>
              </h3>
              <p className="text-[rgb(161,161,170)] leading-relaxed mb-8">
                GrowthWave delivers all-in-one digital solutions for branding, marketing, design, and web development to help businesses and institutions grow online.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[rgb(38,40,42)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail size={20} className="text-[rgb(218,255,1)]" />
                </div>
                <div>
                  <p className="text-[rgb(161,161,170)] text-sm mb-1">Email</p>
                  <a href={`mailto:${contact.email}`} className="text-white hover:text-[rgb(218,255,1)] transition-colors duration-200 font-medium">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[rgb(38,40,42)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-[rgb(218,255,1)]" />
                </div>
                <div>
                  <p className="text-[rgb(161,161,170)] text-sm mb-1">Phone / WhatsApp</p>
                  <a href={`tel:${contact.phone}`} className="text-white hover:text-[rgb(218,255,1)] transition-colors duration-200 font-medium">
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[rgb(38,40,42)] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-[rgb(218,255,1)]" />
                </div>
                <div>
                  <p className="text-[rgb(161,161,170)] text-sm mb-1">Location</p>
                  <p className="text-white font-medium">India</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[rgb(63,63,63)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[rgb(161,161,170)] text-sm">
              © {new Date().getFullYear()} GrowthWave. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-200 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors duration-200 text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

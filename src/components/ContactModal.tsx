import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles, Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  lang: 'fr' | 'en';
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  lang,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: lang === 'fr' ? 'Proposition d’alternance' : 'Apprenticeship offer',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const subject = `${formData.subject}${formData.company ? ` - ${formData.company}` : ''}`;
    const body = [
      `${isFr ? 'Nom' : 'Name'}: ${formData.name}`,
      `${isFr ? 'Entreprise / Organisation' : 'Company / Organization'}: ${formData.company || '-'}`,
      `${isFr ? 'Email' : 'Email'}: ${formData.email}`,
      '',
      formData.message,
    ].join('\n');
    const mailto = `mailto:miketambaw@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 300);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      subject: lang === 'fr' ? 'Proposition d’alternance' : 'Apprenticeship offer',
      company: '',
      message: '',
    });
    onClose();
  };

  const isFr = lang === 'fr';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-all duration-300"
    >
      <div className="relative w-full max-w-xl bg-[#121316] border-2 border-[#D7E2EA]/30 rounded-3xl p-6 sm:p-9 text-[#D7E2EA] shadow-[0_20px_60px_rgba(0,0,0,0.9)] max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#D7E2EA] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3
              id="contact-modal-title"
              className="text-2xl font-bold uppercase tracking-wide text-white mb-2"
            >
              {isFr ? 'Email prêt à envoyer' : 'Email ready to send'}
            </h3>
            <p className="text-[#D7E2EA]/70 mb-6 max-w-md text-sm">
              {isFr
                ? `Merci ${formData.name || ''} ! Votre application mail devrait s’être ouverte avec le message prêt à envoyer.`
                : `Thank you ${formData.name || ''}! Your email application should have opened with the message ready to send.`}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-3 rounded-full border border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest hover:bg-[#D7E2EA]/10 transition-colors"
            >
              {isFr ? 'Fermer' : 'Done'}
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs uppercase tracking-widest mb-3 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>{isFr ? 'Alternance Septembre 2026' : 'Apprenticeship Sept. 2026'}</span>
              </div>
              <h3
                id="contact-modal-title"
                className="text-2xl sm:text-3xl font-black uppercase text-white tracking-wide"
              >
                {isFr ? 'Contactez Mike Wilfried' : 'Contact Mike Wilfried'}
              </h3>
              <p className="text-xs sm:text-sm text-[#D7E2EA]/70 mt-1">
                {isFr
                  ? 'Étudiant ingénieur ISTY • Systèmes Embarqués, IoT & SCADA'
                  : 'Engineering student at ISTY • Embedded Systems, IoT & SCADA'}
              </p>
            </div>

            {/* Direct Contact Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/5 mb-6 text-xs">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a
                  href="mailto:miketambaw@gmail.com"
                  className="text-white hover:underline truncate"
                >
                  miketambaw@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span className="text-white">+33 6 09 76 46 95</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <span>Ermont, Île-de-France (Véhiculé)</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/mike-wilfried-tamba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1 font-medium"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/miketambaw-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-slate-300 transition-colors flex items-center gap-1 font-medium"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5 font-medium">
                    {isFr ? 'Votre Nom' : 'Your Name'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isFr ? 'Ex: Jean Dupont' : 'e.g. John Doe'}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#1A1C22] border border-[#D7E2EA]/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5 font-medium">
                    {isFr ? 'Entreprise / Organisation' : 'Company / Organization'}
                  </label>
                  <input
                    type="text"
                    placeholder={isFr ? 'Ex: Renault, Thales, Eneo...' : 'e.g. Acme Corp'}
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full bg-[#1A1C22] border border-[#D7E2EA]/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5 font-medium">
                  {isFr ? 'Adresse Email' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  placeholder="contact@entreprise.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-[#1A1C22] border border-[#D7E2EA]/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5 font-medium">
                  {isFr ? 'Objet de la prise de contact' : 'Subject'}
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full bg-[#1A1C22] border border-[#D7E2EA]/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                >
                  <option value={isFr ? 'Proposition d’alternance' : 'Apprenticeship offer'}>
                    {isFr ? 'Proposition d’alternance (Sept. 2026)' : 'Apprenticeship offer (Sept. 2026)'}
                  </option>
                  <option value={isFr ? 'Projet Systèmes Embarqués' : 'Embedded Systems Project'}>
                    {isFr ? 'Projet Systèmes Embarqués & Microcontrôleurs' : 'Embedded Systems Project'}
                  </option>
                  <option value={isFr ? 'Supervision SCADA / Réseaux' : 'SCADA / Industrial Networks'}>
                    {isFr ? 'Supervision SCADA / Réseaux Industriels' : 'SCADA / Industrial Networks'}
                  </option>
                  <option value={isFr ? 'Autre demande' : 'Other inquiry'}>
                    {isFr ? 'Autre demande' : 'Other inquiry'}
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#D7E2EA]/80 mb-1.5 font-medium">
                  {isFr ? 'Votre Message' : 'Your Message'}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    isFr
                      ? 'Détails du poste ou du projet, missions, technologies envisagées...'
                      : 'Role details, missions, technologies, or questions...'
                  }
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-[#1A1C22] border border-[#D7E2EA]/20 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors resize-none"
                />
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a
                  href="mailto:miketambaw@gmail.com"
                  className="text-xs text-[#D7E2EA]/70 hover:text-white transition-colors"
                >
                  {isFr ? 'Ou écrire directement via courriel' : 'Or email directly'}
                </a>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-widest text-white px-8 py-3.5 text-xs sm:text-sm cursor-pointer transition-transform active:scale-95 disabled:opacity-50"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid white',
                    outlineOffset: '-3px',
                  }}
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {loading
                      ? isFr
                        ? 'Envoi en cours...'
                        : 'Sending...'
                      : isFr
                      ? 'Envoyer le message'
                      : 'Ouvrir mon application mail'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactModal;

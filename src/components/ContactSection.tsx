import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

const ContactSection = () => {
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle');
  const [message, setMessage] = useState<string>("");
  const [tracking, setTracking] = useState({
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    page_url: "",
    referrer: "",
    user_agent: "",
  });
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    try {
      const u = new URL(window.location.href);
      const qs = u.searchParams;
      setTracking({
        utm_source: qs.get('utm_source') || "",
        utm_medium: qs.get('utm_medium') || "",
        utm_campaign: qs.get('utm_campaign') || "",
        utm_term: qs.get('utm_term') || "",
        utm_content: qs.get('utm_content') || "",
        page_url: window.location.href,
        referrer: document.referrer || "",
        user_agent: navigator.userAgent || "",
      });
    } catch {}
  }, []);

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setMessage('');
    try {
      const form = e.currentTarget;
      const fd = new FormData(form);
      // Primary: send to Formspree (avoids preflight by using FormData)
      const formspree = 'https://formspree.io/f/xyzbyrjq';
      const fd2 = new FormData();
      fd2.append('name', (fd.get('name') || '').toString());
      fd2.append('email', (fd.get('email') || '').toString());
      fd2.append('company', (fd.get('company') || '').toString());
      fd2.append('message', (fd.get('message') || '').toString());
      // pass tracking meta too (Formspree will include in email/submission data)
      fd2.append('utm_source', tracking.utm_source);
      fd2.append('utm_medium', tracking.utm_medium);
      fd2.append('utm_campaign', tracking.utm_campaign);
      fd2.append('utm_term', tracking.utm_term);
      fd2.append('utm_content', tracking.utm_content);
      fd2.append('page_url', tracking.page_url);
      fd2.append('referrer', tracking.referrer);
      fd2.append('user_agent', tracking.user_agent);
      fd2.append('timestamp', new Date().toISOString());
      const res = await fetch(formspree, { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd2 });
      // Formspree returns JSON when Accept header is sent
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus('success');
        setMessage('Thanks! Your request has been recorded.');
        form.reset();
        return;
      }
      // Handle validation errors from Formspree
      const errMsg = data?.errors?.[0]?.message || 'Submission failed. Please try again.';
      setStatus('error');
      setMessage(errMsg);
    } catch (err) {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <div className="bg-saas-black py-16 md:py-24 border-t border-gray-800">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-400">
            Tell us about your site and scope. We’ll arrange a quick consultation and send a tailored proposal.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-saas-darkGray rounded-xl p-6 md:p-8 border border-gray-800 card-shadow">
          <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="name" className="bg-saas-black border border-gray-800 rounded-md p-3 text-white" placeholder="Name" required />
            <input name="email" type="email" className="bg-saas-black border border-gray-800 rounded-md p-3 text-white" placeholder="Email" required />
            <input name="company" className="bg-saas-black border border-gray-800 rounded-md p-3 text-white md:col-span-2" placeholder="Company / Site" />
            <textarea name="message" className="bg-saas-black border border-gray-800 rounded-md p-3 text-white md:col-span-2" placeholder="Tell us about your requirements" rows={5} />
            {/* tracking hidden fields */}
            <input type="hidden" name="utm_source" value={tracking.utm_source} />
            <input type="hidden" name="utm_medium" value={tracking.utm_medium} />
            <input type="hidden" name="utm_campaign" value={tracking.utm_campaign} />
            <input type="hidden" name="utm_term" value={tracking.utm_term} />
            <input type="hidden" name="utm_content" value={tracking.utm_content} />
            <input type="hidden" name="page_url" value={tracking.page_url} />
            <input type="hidden" name="referrer" value={tracking.referrer} />
            <input type="hidden" name="user_agent" value={tracking.user_agent} />
            {/* honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label>
                Do not fill this field
                <input type="text" name="hp" autoComplete="off" tabIndex={-1} />
              </label>
            </div>
            <div className="md:col-span-2 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                We respect your privacy. Your details are safe with us.
              </p>
              <Button disabled={status==='sending'} className="bg-saas-orange hover:bg-orange-600 text-white font-semibold">
                {status==='sending' ? 'Sending…' : 'Request a Callback'}
              </Button>
            </div>
          </form>
          {status !== 'idle' && (
            <div className={`mt-4 text-sm ${status==='success' ? 'text-green-400' : status==='error' ? 'text-red-400' : 'text-gray-300'}`}>
              {message}
            </div>
          )}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-300 text-sm">
            <div>
              <h3 className="font-semibold mb-2 text-white">Call Us</h3>
              <ul className="space-y-1">
                <li><a className="hover:underline" href="tel:+919289260056">+91 9289260056</a></li>
                <li><a className="hover:underline" href="tel:+919289260057">+91 9289260057</a></li>
                <li><a className="hover:underline" href="tel:+919289260058">+91 9289260058</a></li>
                <li><a className="hover:underline" href="tel:+911243159667">0124-3159667</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white">Email</h3>
              <a className="hover:underline" href="mailto:info@gmsfacilities.co.in">info@gmsfacilities.co.in</a>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-white">Address</h3>
              <p>G-5 Shop No. 61, Pankaj Plaza,<br/> Sector 20, Dwarka, Delhi 110077</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;

import React from 'react';
import SEO from './components/SEO';

const Contact = () => {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "اتصلي بنا • خدمة عملاء متجر Mile Cosmo",
    "description": "تواصلي مع فريق خدمة عملاء Mile Cosmo للاستفسارات عن الطلبات، الشحن، أو نصائح روتين العناية بالبشرة والشعر.",
    "url": "https://milecosmo.com/contact",
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '60vh' }}>
      <SEO
        title="Contact Us • Customer Care & Support"
        description="Get in touch with Mile Cosmo customer care for inquiries about orders, shipping, skincare advice, and support."
        canonicalUrl="https://milecosmo.com/contact"
        schema={contactSchema}
      />
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h1 className="section-title">Contact Us (تواصلي معنا)</h1>
        <p style={{ color: 'var(--text-body)', margin: '1rem 0 3rem' }}>
          Have a question or need assistance? We're here to help!
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("شكراً لتواصلكِ معنا! تم استلام رسالتكِ وسنرد عليكِ قريباً.");
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'right' }}
        >
          <div>
            <label htmlFor="contact-name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>الاسم (Name)</label>
            <input id="contact-name" name="name" type="text" required className="input-field" placeholder="اسمكِ الكريم" />
          </div>
          <div>
            <label htmlFor="contact-email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>البريد الإلكتروني أو الهاتف (Email or Phone)</label>
            <input id="contact-email" name="contact" type="text" required className="input-field" placeholder="example@domain.com أو رقم الهاتف" />
          </div>
          <div>
            <label htmlFor="contact-msg" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>رسالتكِ أو استفساركِ (Message)</label>
            <textarea id="contact-msg" name="message" required className="input-field" rows="5" placeholder="كيف يمكننا مساعدتكِ اليوم؟"></textarea>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem' }}>إرسال الرسالة (Send Message)</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

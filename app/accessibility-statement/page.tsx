import AccessibilityStatementForm from '@/components/forms/AccessibilityStatementForm';

export default function AccessibilityStatementPage() {
  return (
    <div className="accessibility-statement-page">
      <h1>Accessibility Statement</h1>
      
      <section className="accessibility-intro">
        <h2>Our Commitment to Accessibility</h2>
        <p>
          CriticalWave is committed to ensuring digital accessibility for people with disabilities. 
          We are continually improving the user experience for everyone and applying the relevant 
          accessibility standards to ensure we provide equal access to all users.
        </p>
        
        <h3>Conformance Status</h3>
        <p>
          The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and 
          developers to improve accessibility for people with disabilities. We aim to conform to 
          WCAG 2.1 Level AA standards.
        </p>
        
        <h3>Feedback</h3>
        <p>
          We welcome your feedback on the accessibility of our website. Please let us know if 
          you encounter accessibility barriers by using the form below.
        </p>
      </section>

      <AccessibilityStatementForm />
      
      <section className="accessibility-contact">
        <h2>Alternative Contact Methods</h2>
        <p>
          If you prefer not to use the online form, you can contact us directly:
        </p>
        <ul>
          <li>Email: accessibility@criticalwave.com</li>
          <li>Phone: 1-800-CRITICAL (1-800-274-8422)</li>
          <li>Mail: CriticalWave Accessibility Team, [Address]</li>
        </ul>
      </section>
    </div>
  );
}


import React from "react";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Introduction",
      content: `NISS Technology ("we", "our", or "us") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, store and protect your information when you visit our website, submit an enquiry or interact with our advertisements and lead forms.`
    },
    {
      title: "2. Information We Collect",
      content: `We may collect the following information when you contact us or submit an enquiry:`,
      points: [
        "Full Name",
        "Mobile Number",
        "Email Address",
        "Information you voluntarily provide through enquiry forms, advertisements or other communication channels."
      ]
    },
    {
      title: "3. How We Use Your Information",
      content: "We may use your information for the following purposes:",
      points: [
        "To contact you regarding your enquiries.",
        "To provide information about our products and services.",
        "To respond to your questions and requests.",
        "To share relevant updates and service-related information.",
        "To improve our customer support and services."
      ]
    },
    {
      title: "4. Facebook and Instagram Lead Forms",
      content: `If you submit your information through Facebook or Instagram Lead Ads, the information you provide may be shared with NISS Technology. Meta may pre-fill certain information from your profile. We use submitted information only for the purposes described in this Privacy Policy. Your information is also subject to Meta's applicable privacy policies.`
    },
    {
      title: "5. Sharing of Information",
      content: `We do not sell or rent your personal information. We may share information with authorized service providers or technology partners when necessary to operate our business, manage customer enquiries or provide services.`
    },
    {
      title: "6. Data Security",
      content: `We take reasonable measures to protect your personal information against unauthorized access, misuse, alteration or disclosure. However, no method of electronic storage or transmission over the internet is completely secure.`
    },
    {
      title: "7. Data Retention",
      content: `We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this Privacy Policy or to comply with applicable legal requirements.`
    },
    {
      title: "8. Your Privacy Rights",
      content: `You may request access to, correction of or deletion of your personal information, subject to applicable laws. You may also request that we stop contacting you for promotional purposes.`
    },
    {
      title: "9. Third-Party Services",
      content: `Our website or advertisements may use third-party platforms and services, including Meta (Facebook and Instagram). These platforms may process information according to their own privacy policies.`
    },
    {
      title: "10. Children's Privacy",
      content: `Our services are not intended to knowingly collect personal information from children without appropriate consent where required by applicable law.`
    },
    {
      title: "11. Changes to This Privacy Policy",
      content: `We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.`
    }
  ];

  return (
    <main style={{
      maxWidth: "900px",
      margin: "50px auto",
      padding: "30px 24px",
      fontFamily: "Arial, sans-serif",
      color: "#263238",
      lineHeight: 1.8,
      background: "#ffffff"
    }}>
      <header style={{
        borderBottom: "3px solid #1677ff",
        paddingBottom: "20px",
        marginBottom: "30px"
      }}>
        <h1 style={{ color: "#123b70", fontSize: "34px" }}>
          Privacy Policy
        </h1>
        <h2 style={{ fontSize: "20px", color: "#1677ff" }}>
          NISS Technology
        </h2>
        <p style={{ color: "#667085" }}>
          Last Updated: December 10, 2026
        </p>
      </header>

      <p>
        Welcome to NISS Technology. Your privacy is important to us.
        Please read this policy to understand how we handle your
        personal information.
      </p>

      {sections.map((section, index) => (
        <section key={index} style={{ marginBottom: "28px" }}>
          <h2 style={{
            color: "#123b70",
            fontSize: "21px",
            marginBottom: "10px"
          }}>
            {section.title}
          </h2>

          <p>{section.content}</p>

          {section.points && (
            <ul style={{ paddingLeft: "25px" }}>
              {section.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section style={{ marginTop: "35px" }}>
        <h2 style={{ color: "#123b70" }}>
          12. Contact Us
        </h2>

        <p>
          If you have any questions or requests regarding this
          Privacy Policy, please contact us:
        </p>

        <p><strong>Company:</strong> NISS Technology</p>
        <p>
          <strong>Website:</strong>{" "}
          <a href="https://www.nisstechnology.com/">
            www.nisstechnology.com
          </a>
        </p>
        <p>
          <strong>Email:</strong> [ADD OFFICIAL COMPANY EMAIL]
        </p>
        <p>
          <strong>Phone:</strong> [ADD OFFICIAL COMPANY PHONE]
        </p>
        <p>
          <strong>Business Address:</strong> [ADD COMPANY ADDRESS]
        </p>
      </section>

      <footer style={{
        borderTop: "1px solid #dddddd",
        marginTop: "40px",
        paddingTop: "20px",
        color: "#667085",
        textAlign: "center",
        fontSize: "14px"
      }}>
        © {new Date().getFullYear()} NISS Technology. All Rights Reserved.
      </footer>
    </main>
  );
};

export default PrivacyPolicy;

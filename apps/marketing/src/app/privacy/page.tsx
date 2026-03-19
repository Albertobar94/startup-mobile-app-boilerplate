import type React from "react";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage(): React.ReactElement {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold">Privacy Policy</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>Last updated: March 2026</p>
        <p>
          This privacy policy describes how we collect, use, and protect your personal information
          when you use our application.
        </p>
        <h2>Information We Collect</h2>
        <p>
          We collect information you provide directly to us, such as when you create an account.
        </p>
        <h2>How We Use Your Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services.</p>
        <h2>Contact Us</h2>
        <p>
          If you have questions about this privacy policy, please contact us at support@example.com.
        </p>
      </div>
    </div>
  );
}

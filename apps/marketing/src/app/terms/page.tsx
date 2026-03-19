import type React from "react";

export const metadata = {
  title: "Terms of Service",
};

export default function TermsPage(): React.ReactElement {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold">Terms of Service</h1>
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p>Last updated: March 2026</p>
        <p>By using our service, you agree to these terms. Please read them carefully.</p>
        <h2>Use of Service</h2>
        <p>You must follow any policies made available to you within the service.</p>
        <h2>Your Account</h2>
        <p>You are responsible for safeguarding your account credentials.</p>
        <h2>Termination</h2>
        <p>We may suspend or terminate your access at any time for any reason.</p>
      </div>
    </div>
  );
}

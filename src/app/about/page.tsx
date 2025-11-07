// src/app/about/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About MyTaxApp – Simple, Secure Tax Filing',
  description:
    'Learn who we are, our mission, and why thousands trust MyTaxApp for their tax needs.',
};

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">About MyTaxApp</h1>

      <section className="prose prose-lg mb-10">
        <p>
          MyTaxApp was founded in 2023 with a single goal: **make tax filing painless**.
          We combine modern web technology with tax-law expertise to give you a fast,
          accurate, and secure experience.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
        <p>
          To empower every taxpayer—individuals, freelancers, and small businesses—with
          tools that save time, maximize refunds, and stay 100% compliant with the IRS.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4">Why Choose Us?</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Bank-level encryption for all data</li>
          <li>Real-time deduction suggestions powered by AI</li>
          <li>Free e-filing for federal returns (state extra)</li>
          <li>24/7 human support via chat</li>
        </ul>
      </section>
    </main>
  );
}
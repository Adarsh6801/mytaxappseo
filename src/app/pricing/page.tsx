// src/app/pricing/page.tsx
import type { Metadata } from 'next';
import { readFile } from 'fs/promises';
import path from 'path';

export const metadata: Metadata = {
  title: 'Pricing – Choose the Right Plan for Your Taxes',
  description:
    'Transparent pricing for MyTaxApp. From free basic filing to enterprise solutions.',
};

interface Plan {
  id: string;
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
}

/**
 * Server-side data fetching – runs on every request (SSR).
 * In production you could replace this with a DB call or external API.
 */
async function getPlans(): Promise<Plan[]> {
  const filePath = path.join(process.cwd(), 'src', 'data', 'pricing.json');
  const json = await readFile(filePath, 'utf-8');
  return JSON.parse(json);
}

export default async function PricingPage() {
  const plans = await getPlans();

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-lg text-gray-600">
          Pick the plan that fits your tax needs. No hidden fees.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

      </div>
    </main>
  );
}
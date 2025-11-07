export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-8">Welcome to MyTaxApp</h1>
        <p className="mb-4">
          Simplify your tax filing in 2025. Discover easy ways to claim deductions, track refunds, and get IRS-compliant advice.
        </p>
        {/* Add more components like a tax calculator here */}
      </div>
    </main>
  );
}
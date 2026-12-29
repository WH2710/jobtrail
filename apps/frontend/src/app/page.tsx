export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="px-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-slate-900">
          Job<span className="text-emerald-600">Trail</span>
        </h1>

        <p className="mt-4 text-lg text-slate-500">
          Your job search, organized.
        </p>

        <span className="mt-6 inline-block rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
          Under development
        </span>
      </div>
    </main>
  );
}
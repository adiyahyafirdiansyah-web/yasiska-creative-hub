type SetupPlaceholderProps = {
  area: "Public" | "Admin";
};

export function SetupPlaceholder({ area }: SetupPlaceholderProps) {
  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <section className="w-full max-w-xl rounded-xl border border-stone-200 bg-white p-8 sm:p-10">
        <p className="text-sm font-medium tracking-wide text-stone-500">
          Prototype setup · {area} routes
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-stone-900">
          Yasiska Creative Hub
        </h1>
        <p className="mt-3 leading-7 text-stone-600">
          Project foundation is ready. Product pages will be developed in
          their planned implementation phases.
        </p>
      </section>
    </main>
  );
}

import { Suspense } from "react";
import { getMessages } from "@/i18n";
import { DatabaseStatus } from "./database-status";

export default function Home() {
  const t = getMessages();
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-8 px-6 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">{t.app.name}</h1>
        <p className="opacity-80">{t.app.tagline}</p>
      </header>
      <section className="flex flex-col gap-3 rounded-lg border border-current/15 p-5">
        <h2 className="text-lg font-medium">{t.health.heading}</h2>
        <Suspense fallback={<p>{t.health.checking}</p>}>
          <DatabaseStatus />
        </Suspense>
      </section>
    </main>
  );
}

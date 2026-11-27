import { Brand } from "./brand";

const points = [
  {
    title: "Matched to your profile",
    text: "Listings are filtered by your education level and ranked by your skills and interests.",
  },
  {
    title: "Deadlines up front",
    text: "Every scholarship and job shows how many days are left to apply.",
  },
  {
    title: "Local information in one place",
    text: "Events, news and organizations in Kakuma and Kalobeyei.",
  },
];

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <Brand />
        </div>
      </header>

      <main className="grid flex-1 lg:grid-cols-2">
        <section className="bg-surface px-6 py-12 lg:px-16 lg:py-24">
          <div className="mx-auto max-w-lg">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Scholarships, jobs and events for Kakuma and Kalobeyei.
            </h1>
            <p className="mt-4 text-muted">
              Add your education and skills once. Kakuma Connect shows the
              opportunities you qualify for.
            </p>
            <ul className="mt-10 hidden space-y-6 lg:block">
              {points.map((p) => (
                <li key={p.title}>
                  <p className="font-medium">{p.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 py-12 lg:px-16 lg:py-24">
          <div className="mx-auto w-full max-w-sm">
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-1 text-muted">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
        </section>
      </main>
    </div>
  );
}

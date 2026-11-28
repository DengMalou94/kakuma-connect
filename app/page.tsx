
import Link from "next/link";
import { Brand } from "@/components/brand";

const sections = [
  {
    number: "01",
    title: "Education",
    description: "Learning resources, institutions and educational support.",
    color: "bg-[#E7F1EE]",
    label: "LEARNING",
  },
  {
    number: "02",
    title: "Scholarships",
    description: "Discover funding opportunities and scholarship programmes.",
    color: "bg-[#FFF2DE]",
    label: "EDUCATION FUNDING",
    href: "/scholarships",
  },
  {
    number: "03",
    title: "Jobs & Opportunities",
    description: "Find employment, internships, training and skills programmes.",
    color: "bg-[#E9EEF7]",
    label: "CAREER DEVELOPMENT",
  },
  {
    number: "04",
    title: "Community News",
    description: "Stay informed about what's happening in our community.",
    color: "bg-[#F5EAF0]",
    label: "COMMUNITY UPDATES",
  },
  {
    number: "05",
    title: "Organizations",
    description: "Explore organizations and services working in our community.",
    color: "bg-[#EAF1F4]",
    label: "LOCAL DIRECTORY",
  },
  {
    number: "06",
    title: "Events",
    description: "Discover community events, workshops and activities.",
    color: "bg-[#F8F0E3]",
    label: "WHAT'S HAPPENING",
  },
];

const principles = [
  {
    number: "01",
    title: "Community first",
    description:
      "Built around the information, needs and aspirations of Kakuma and Kalobeyei residents.",
  },
  {
    number: "02",
    title: "Verified information",
    description:
      "Information is reviewed before publication to help people find reliable opportunities.",
  },
  {
    number: "03",
    title: "Accessible to everyone",
    description:
      "A welcoming digital space designed for different languages, devices and backgrounds.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F5F3ED] text-[#142B45]">
      <header className="sticky top-0 z-50 border-b border-[#142B45]/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <Link href="/" aria-label="Kakuma Connect home">
            <Brand />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link href="#explore" className="text-sm font-medium text-[#526477] transition hover:text-[#159C91]">
              Explore
            </Link>
            <Link href="#about" className="text-sm font-medium text-[#526477] transition hover:text-[#159C91]">
              About
            </Link>
            <Link href="#community" className="text-sm font-medium text-[#526477] transition hover:text-[#159C91]">
              Our community
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-semibold text-[#142B45] transition hover:bg-[#F5F3ED] sm:inline-flex"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#159C91]"
            >
              Join Kakuma Connect
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#142B45]">
        <div className="pointer-events-none absolute -right-40 -top-44 h-[540px] w-[540px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-20 -top-24 h-[380px] w-[380px] rounded-full border border-white/[0.08]" />
        <div className="absolute bottom-0 left-0 h-1 w-40 bg-[#E8A33D]" />

        <div className="relative mx-auto grid max-w-[1280px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <p className="mb-7 inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#B9E7DD]">
              A COMMUNITY-POWERED DIGITAL PLATFORM
            </p>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl lg:text-[64px]">
              Opportunity begins with
              <span className="text-[#55C7B6]"> connection.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Discover scholarships, education, jobs, community news,
              organizations and opportunities connecting the people of Kakuma
              and Kalobeyei.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#explore"
                className="inline-flex rounded-full bg-[#159C91] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#117E75]"
              >
                Explore opportunities
              </Link>
              <Link
                href="#about"
                className="inline-flex rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Discover our mission
              </Link>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/15 pt-7">
              <div>
                <p className="text-sm font-semibold text-white">Kakuma</p>
                <p className="mt-1 text-xs leading-5 text-white/50">Refugee community</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Kalobeyei</p>
                <p className="mt-1 text-xs leading-5 text-white/50">Settlement community</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">One platform</p>
                <p className="mt-1 text-xs leading-5 text-white/50">Shared opportunities</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="rounded-[28px] border border-white/15 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.2em] text-white/45">
                    KAKUMA CONNECT
                  </p>
                  <p className="mt-2 text-xl font-bold text-white">
                    Your community hub
                  </p>
                </div>
                <span className="rounded-full bg-[#159C91]/20 px-3 py-1.5 text-[10px] font-bold tracking-wider text-[#75D8CA]">
                  DISCOVER
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-[#F5F3ED] p-6 sm:p-7">
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#159C91]">
                  CONNECT. DISCOVER. GROW.
                </p>
                <p className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#142B45] sm:text-3xl">
                  Find the information that moves you forward.
                </p>
                <p className="mt-4 text-sm leading-6 text-[#64748B]">
                  A shared space for opportunities, resources and community
                  information.
                </p>
                <Link
                  href="/scholarships"
                  className="mt-6 inline-flex border-b-2 border-[#159C91] pb-1 text-sm font-bold text-[#142B45] transition hover:text-[#159C91]"
                >
                  Explore scholarships
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  ["Scholarships", "Education funding", "bg-[#E8A33D]"],
                  ["Opportunities", "Jobs and training", "bg-[#75D8CA]"],
                  ["Community", "News and updates", "bg-[#A9C5F2]"],
                  ["Events", "Activities and workshops", "bg-[#E8A33D]"],
                ].map(([title, description, accent]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <span className={`block h-1 w-8 rounded-full ${accent}`} />
                    <p className="mt-4 text-sm font-bold text-white">{title}</p>
                    <p className="mt-1 text-xs leading-5 text-white/50">
                      {description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-center text-[10px] font-semibold tracking-[0.18em] text-white/35">
                TOGETHER WE MOVE FORWARD
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#142B45]/10 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">
          <p className="text-sm font-semibold text-[#142B45]">
            One community. Many possibilities.
          </p>
          <p className="text-sm text-[#64748B]">
            Bringing useful community information into one accessible place.
          </p>
        </div>
      </section>

      <section id="explore" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#159C91]">
                EXPLORE THE PLATFORM
              </p>
              <h2 className="mt-4 max-w-xl text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Find what you need.
                <span className="text-[#159C91]"> Discover what's possible.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#64748B]">
              From learning and career development to local events and
              community services, start exploring what connects us.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section) => (
              <Link
                key={section.number}
                href={section.href || "/login"}
                className="group rounded-[22px] border border-[#142B45]/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#159C91]/40 hover:shadow-xl sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#526477] ${section.color}`}>
                    {section.label}
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-[#A0ACB9]">
                    {section.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-bold tracking-tight">
                  {section.title}
                </h3>
                <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#64748B]">
                  {section.description}
                </p>
                <div className="mt-7 border-t border-[#142B45]/10 pt-5 text-sm font-bold text-[#159C91] transition group-hover:text-[#117E75]">
                  Explore section
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="scroll-mt-24 bg-[#E8EFEB] px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#159C91]">
              BUILT AROUND OUR COMMUNITY
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl">
              The right information can change a future.
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#526477]">
              Opportunities exist across our communities, but information can
              be difficult to find. Kakuma Connect brings important resources
              closer to the people who need them.
            </p>
            <Link
              href="/signup"
              className="mt-8 inline-flex rounded-full bg-[#142B45] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#159C91]"
            >
              Become part of the community
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className={`rounded-[22px] bg-white p-7 ${
                  index === 2 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="text-xs font-bold tracking-[0.15em] text-[#159C91]">
                  {principle.number}
                </span>
                <h3 className="mt-4 text-lg font-bold">{principle.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#64748B]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#159C91]">
            OUR PURPOSE
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
            Connecting people to information, resources and possibility.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#64748B] sm:text-base">
            Kakuma Connect is an independent community digital platform
            designed to make opportunities and useful information more
            accessible to residents of Kakuma and Kalobeyei. We believe
            everyone deserves a chance to discover, learn and grow.
          </p>
        </div>
      </section>

      <section className="bg-[#142B45] px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#75D8CA]">
              YOUR COMMUNITY. YOUR CONNECTION.
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">
              Let's move forward, together.
            </h2>
            <p className="mt-3 text-sm text-white/60">
              Discover the opportunities waiting to be found.
            </p>
          </div>
          <Link
            href="/signup"
            className="inline-flex rounded-full bg-[#E8A33D] px-7 py-3.5 text-sm font-bold text-[#142B45] transition hover:bg-[#F4BD68]"
          >
            Get connected
          </Link>
        </div>
      </section>

      <footer className="bg-[#0D2035] px-5 py-10 text-white sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Brand />
            <p className="mt-3 max-w-sm text-xs leading-6 text-white/50">
              Connecting Kakuma and Kalobeyei to information, resources and
              opportunities.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
            <Link href="#explore" className="hover:text-white">Explore</Link>
            <Link href="#about" className="hover:text-white">About</Link>
            <Link href="/login" className="hover:text-white">Log in</Link>
            <Link href="/signup" className="hover:text-white">Sign up</Link>
            <Link href="/scholarships" className="hover:text-white">Scholarships</Link>
          </div>
        </div>

        <div className="mx-auto mt-9 max-w-[1280px] border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Kakuma Connect. Built for our community.
        </div>
      </footer>
    </main>
  );
}

"use client";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/hooks/useAuth";
import { SectionHeading, Surface } from "@/components/TemplateUI";

const steps = [
  "Pick your role: NGO (can book a location) or User (view only).",
  "NGO submits name + location. If another NGO already claimed it, the API returns 409.",
  "Users browse the public list of NGOs and locations; admins can audit via /api/admin.",
];

export default function Home() {
  const { user, isAuthenticated, loading } = useAuth();

  const isNgo = user?.role === "ngo";
  // Different actions based on auth state
  const getActions = () => {
    if (loading) return [];
    
    if (!isAuthenticated) {
      // Not logged in
      return [
        {
          title: "Register as NGO",
          href: "/ngo/register",
          description: "Create an NGO account and claim your first location.",
        },
        {
          title: "Browse NGOs",
          href: "/ngo/list",
          description: "View all registered NGOs and their locations.",
        },
        {
          title: "Login",
          href: "/login",
          description: "Already have an account? Sign in here.",
        },
      ];
    }
    
    if (isNgo) {
      // Logged in as NGO
      return [
        {
          title: "Add New Location",
          href: "/ngo/claim",
          description: "Claim another location for your NGO.",
        },
        {
          title: "Manage Locations",
          href: "/ngo/my",
          description: "View and edit your registered locations.",
        },
        {
          title: "Browse All NGOs",
          href: "/ngo/list",
          description: "See all registered NGOs in the directory.",
        },
      ];
    }
    
    // Logged in as regular user
    return [
      {
        title: "Browse NGOs",
        href: "/ngo/list",
        description: "View all registered NGOs and their locations.",
      },
      {
        title: "Dashboard",
        href: "/dashboard",
        description: "View your account information.",
      },
    ];
  };

  const actions = getActions();

  return (
    <main className="space-y-10 py-4 sm:py-6">
      <section className="overflow-hidden rounded-[2.5rem] border border-white/70 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.12)]">
        <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-135 overflow-hidden bg-[linear-gradient(135deg,rgba(18,24,38,0.96),rgba(55,65,81,0.92))] px-6 py-10 text-white sm:px-10 sm:py-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.18),transparent_28%)]" />
            <div className="relative z-10 flex h-full flex-col justify-between gap-10">
              <div className="space-y-5">
                <p className="font-display text-sm uppercase tracking-[0.28em] text-amber-200/90">Ledger · NGO slotting</p>
                <h1 className="max-w-xl text-4xl font-semibold leading-tight text-balance sm:text-6xl">Join the movement to keep NGO ratings verified</h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
                  NGO owners claim locations, generate short-lived OTPs, and publish verified reviews. Users browse the public directory, validate the OTP, and submit a score that updates the average instantly.
                </p>

                <div className="flex flex-wrap gap-3 text-sm text-slate-100">
                  <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur">Unique location lock</span>
                  <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur">OTP-gated ratings</span>
                  <span className="rounded-full bg-white/10 px-4 py-2 backdrop-blur">Public NGO directory</span>
                </div>

                {isAuthenticated && user ? (
                  <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm backdrop-blur">
                    <span>Signed in as {user.name}</span>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${isNgo ? "bg-emerald-300 text-emerald-950" : "bg-blue-300 text-blue-950"}`}>
                      {user.role.toUpperCase()}
                    </span>
                    {isNgo && user.ngos && user.ngos.length > 0 ? <span>· {user.ngos.length} location(s)</span> : null}
                  </div>
                ) : null}
              </div>

              <div className="flex flex-wrap gap-3">
                {actions.slice(0, 2).map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={index === 0 ? "rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-300" : "rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-medium text-white hover:bg-white/15"}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative min-h-67.5 overflow-hidden">
              <Image src="/fundraiser/children-education.jpg" alt="Children education program in India" fill className="object-cover" priority />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-slate-950/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-3xl bg-white/90 p-4 shadow-lg backdrop-blur">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Featured cause</p>
                <p className="mt-1 text-lg font-semibold text-slate-900">Verified NGOs only</p>
                <p className="mt-1 text-sm text-slate-600">Each location is locked to one owner and ratings need an OTP.</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-0">
              {[
                "/fundraiser/women-empowerment.jpg",
                "/fundraiser/community-service.jpg",
                "/fundraiser/ngo-visit-overview.jpg",
              ].map((src, index) => (
                <div key={src} className={`relative min-h-33.75 overflow-hidden ${index === 2 ? "sm:col-span-3 lg:col-span-1" : ""}`}>
                  <Image src={src} alt="Template hero collage" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Browse NGOs", href: "/ngo/list", title: "Public directory", description: "See every registered NGO and their live rating averages.", image: "/fundraiser/children.jpg" },
          { label: "Claim location", href: "/ngo/claim", title: "Owner workflow", description: "Claim another location and keep your listings organized.", image: "/fundraiser/food-distribution.jpg" },
          { label: "Generate OTP", href: "/ngo/my", title: "Verified reviews", description: "Create a time-limited OTP that users must enter to rate.", image: "/fundraiser/hospitals.jpg" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative min-h-65 overflow-hidden rounded-4xl shadow-[0_18px_50px_rgba(15,23,42,0.14)]"
          >
            <Image src={item.image} alt={item.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-display text-xs uppercase tracking-[0.24em] text-amber-200/90">{item.label}</p>
              <h2 className="mt-1 text-2xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-200">{item.description}</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Surface className="overflow-hidden">
          <div className="px-6 py-5 sm:px-8">
            <SectionHeading eyebrow="Latest causes" title="What the platform gives you" description="This replaces the old placeholder marketing copy with the actual product flow." />
          </div>
          <div className="grid gap-0 md:grid-cols-3">
            {[
              {
                image: "/fundraiser/ngo.jpg",
                badge: "Locations",
                title: "Claim unique locations",
                text: "Each location can be claimed once, so your NGO listings stay clean and exclusive.",
              },
              {
                image: "/fundraiser/ngo-visit-overview.jpg",
                badge: "Ratings",
                title: "OTP-verified reviews",
                text: "A short-lived OTP must be entered before a user can leave a rating.",
              },
              {
                image: "/fundraiser/women-empowerment.jpg",
                badge: "Average",
                title: "Public score summary",
                text: "The NGO list shows the average rating and rating count like a marketplace.",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-slate-200 md:border-t-0 md:border-l first:border-l-0">
                <Image src={item.image} alt={item.title} width={520} height={320} className="h-56 w-full object-cover" />
                <div className="p-5">
                  <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">{item.badge}</span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Surface>

        <div className="space-y-4">
          <Surface className="p-6">
            <SectionHeading eyebrow="Workflow" title="How it works" description="The landing page now matches the template's rhythm while keeping your app logic." />
            <ol className="mt-5 space-y-3 text-sm text-slate-700">
              {steps.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                  <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Surface>

          {isNgo ? (
            <Surface className="p-6">
              <SectionHeading eyebrow="Owner tools" title="NGO account features" description="A cleaner version of the original account summary." />
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                <div className="rounded-2xl bg-emerald-50 px-4 py-3">Claim multiple locations for your NGO</div>
                <div className="rounded-2xl bg-emerald-50 px-4 py-3">Generate OTPs for verified ratings</div>
                <div className="rounded-2xl bg-emerald-50 px-4 py-3">Edit contact info and descriptions</div>
              </div>
            </Surface>
          ) : null}

          {!isAuthenticated ? (
            <Surface className="p-6">
              <SectionHeading eyebrow="Start here" title="Pick your role" description="Register as an NGO if you want to claim locations, or sign up as a user to browse and rate." />
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/signup" className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300">Sign up</Link>
                <Link href="/login" className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-50">Login</Link>
              </div>
            </Surface>
          ) : null}
        </div>
      </section>

      <Surface className="p-6">
        <SectionHeading eyebrow="Platform" title="API guardrails" description="The system stays the same; only the landing presentation has changed." />
        <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 px-4 py-4">Prisma enforces one NGO per location.</div>
          <div className="rounded-3xl bg-slate-50 px-4 py-4">Public reads stay open; writes require JWT.</div>
          <div className="rounded-3xl bg-slate-50 px-4 py-4">Rating averages update after OTP validation.</div>
        </div>
      </Surface>
    </main>
  );
}

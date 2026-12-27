"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchJson } from "@/lib/api";

// "Open profile →" style link at the bottom of each menu card
function Go({ label }: { label: string }) {
  return (
    <span className="mt-auto pt-5 font-bold text-maroon-700">
      {label} <span className="inline-block transition group-hover:translate-x-1">→</span>
    </span>
  );
}

// Menu shown after logging in: choose where to go next
export default function HomeMenu() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [ready, setReady] = useState(false);
  const [isAlumni, setIsAlumni] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    const id = localStorage.getItem("alumniId");
    if (!id) {
      router.push("/login");
      return;
    }
    setName((localStorage.getItem("alumniName") || "").split(" ")[0]);
    setIsAdmin(localStorage.getItem("isAdmin") === "true");
    setReady(true);

    // Alumni and friends receive connection requests: show their card with a count
    fetchJson<{ classification: string }>(`/api/alumni/${id}`, { cache: "no-store" })
      .then(async (p) => {
        if (!["Alumni", "Friend of BAEN"].includes(p.classification)) return;
        setIsAlumni(true);
        const inbox = await fetchJson<{ status: string }[]>(
          `/api/connections/inbox?alumniId=${encodeURIComponent(id)}`,
          { cache: "no-store" },
        );
        setPendingCount(inbox.filter((r) => r.status === "pending").length);
      })
      .catch(() => {});
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("alumniId");
    localStorage.removeItem("alumniName");
    localStorage.removeItem("isAdmin");
    router.push("/");
  };

  if (!ready) return null;

  const cardClass =
    "card group flex flex-col !p-7 transition hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(0,0,0,0.16)]";

  return (
    <main className="flex-1 px-4 py-14">
      <div className="w-full max-w-4xl mx-auto">
        <h1 className="page-title mb-4">
          {name ? `Welcome, ${name}` : "Welcome"}
        </h1>
        <p className="page-lead text-center mb-10">
          Where would you like to go?
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          <a href="/profile" className={cardClass}>
            <p className="card-title">My Profile</p>
            <p className="card-hint mt-3">
              View and update your information.
            </p>
            <Go label="Open profile" />
          </a>

          <a href="/portal" className={cardClass}>
            <p className="card-title">BAEN Community Portal</p>
            <p className="card-hint mt-3">
              Tell us what you&apos;re looking for and send a connection
              request to BAEN alumni and friends.
            </p>
            <Go label="Go to portal" />
          </a>

          {isAlumni && (
            <a href="/connections" className={cardClass}>
              <p className="card-title">
                BAEN Connections Proposals
                {pendingCount > 0 && (
                  <span className="ml-2 inline-block rounded-full bg-maroon-700 px-2.5 py-0.5 text-sm font-bold text-white align-middle">
                    {pendingCount} new
                  </span>
                )}
              </p>
              <p className="card-hint mt-3">
                Review connection requests and choose who to connect with.
              </p>
              <Go label="Review requests" />
            </a>
          )}

          {isAdmin && (
            <a href="/admin" className={cardClass}>
              <p className="card-title">Admin Directory</p>
              <p className="card-hint mt-3">
                View and sort all alumni and student profiles.
              </p>
              <Go label="Open directory" />
            </a>
          )}
        </div>

        <div className="flex justify-center mt-12">
          <button onClick={handleLogout} className="btn-outline">
            Log Out
          </button>
        </div>
      </div>
    </main>
  );
}

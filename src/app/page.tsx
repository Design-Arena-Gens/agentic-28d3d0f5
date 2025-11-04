import PlayerCard from "@/components/PlayerCard";
import { players } from "@/data/players";

const Page = () => (
  <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
    <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-black via-dark to-black px-6 py-10 shadow-glow">
      <p className="text-sm uppercase tracking-[0.4em] text-accent-muted">Valorant x CS</p>
      <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold text-white sm:text-5xl">
        Valorant pros forged in tier 1 Counter-Strike
      </h1>
      <p className="mt-6 max-w-2xl text-base text-white/80">
        These competitors honed their fundamentals on Counter-Strike&apos;s biggest stages—Majors,
        Intel Grand Slam runs, and international LANs—before redefining their legacies inside
        Riot&apos;s tactical shooter.
      </p>
    </section>

    <section className="grid gap-8">
      {players.map((player) => (
        <PlayerCard key={player.handle} player={player} />
      ))}
    </section>
  </main>
);

export default Page;

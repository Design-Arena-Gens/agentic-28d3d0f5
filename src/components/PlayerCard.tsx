import type { Player } from "@/data/players";

type PlayerCardProps = {
  player: Player;
};

const SectionHeader = ({ title }: { title: string }) => (
  <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-muted">
    {title}
  </h3>
);

const Pill = ({ text, title }: { text: string; title?: string }) => (
  <span
    className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90"
    title={title ?? text}
  >
    {text}
  </span>
);

const StatBadge = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col rounded-lg border border-white/10 bg-white/5 px-3 py-2">
    <span className="text-xs uppercase tracking-wide text-white/60">{label}</span>
    <span className="text-sm font-semibold text-white">{value}</span>
  </div>
);

const TimelineItem = ({
  title,
  event,
  year
}: {
  title: string;
  event: string;
  year: number;
}) => (
  <div className="relative pl-6">
    <span className="absolute left-0 top-1 h-2 w-2 rounded-full bg-accent" />
    <p className="text-sm font-semibold">{event}</p>
    <p className="text-xs text-white/70">
      {title} • {year}
    </p>
  </div>
);

const PlayerCard = ({ player }: PlayerCardProps) => (
  <article className="group flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow transition hover:-translate-y-1 hover:border-accent hover:bg-white/10">
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <span className="text-sm uppercase tracking-wider text-accent-muted">
          {player.handle}
        </span>
        <h2 className="mt-1 text-2xl font-heading font-semibold text-white">{player.name}</h2>
        <p className="text-sm text-white/70">
          {player.nationality} • {player.roles.join(" • ")}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {player.signatureAgents.map((agent) => (
          <Pill key={agent} text={agent} />
        ))}
      </div>
    </header>

    <p className="text-sm leading-relaxed text-white/80">{player.story}</p>

    <section className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <SectionHeader title="Counter-Strike legacy" />
        <div className="space-y-3 rounded-2xl bg-black/30 p-4">
          <div className="flex flex-wrap gap-2" aria-label={`${player.handle} CS teams`}>
            {player.csCareer.teams.map((team) => (
              <Pill
                key={`${player.handle}-${team.name}-${team.years}`}
                text={`${team.name} • ${team.years}`}
                title={team.notes}
              />
            ))}
          </div>
          <div className="space-y-3">
            {player.csCareer.highlights.map((highlight) => (
              <TimelineItem key={`${highlight.event}-${highlight.year}`} {...highlight} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <SectionHeader title="Valorant impact" />
        <div className="space-y-3 rounded-2xl bg-black/30 p-4">
          <div className="flex flex-wrap gap-2" aria-label={`${player.handle} Valorant teams`}>
            {player.valorantCareer.teams.map((team) => (
              <Pill
                key={`${player.handle}-${team.name}-${team.years}`}
                text={`${team.name} • ${team.years}`}
                title={team.notes}
              />
            ))}
          </div>
          <div className="space-y-3">
            {player.valorantCareer.highlights.map((highlight) => (
              <TimelineItem key={`${highlight.event}-${highlight.year}`} {...highlight} />
            ))}
          </div>
        </div>
      </div>
    </section>

    <footer className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
        {player.notableStats.map((stat) => (
          <StatBadge key={`${player.handle}-${stat.label}`} {...stat} />
        ))}
      </div>

      {player.links && (
        <div className="flex flex-wrap gap-3">
          {player.links.map((link) => (
            <a
              key={`${player.handle}-${link.label}`}
              href={link.url}
              className="text-sm font-semibold text-accent hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </footer>
  </article>
);

export default PlayerCard;

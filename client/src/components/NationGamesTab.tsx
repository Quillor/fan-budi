import { nationGames, NationGame, FlatGame, nationLeague } from "@/data/games";
import { GameCard } from "@/pages/Games";

function toFlatGame(game: NationGame, nationId: string): FlatGame {
  return { ...game, league: nationLeague[nationId] ?? "", nationId };
}

export function NationGamesTab({ nationId }: { nationId: string }) {
  const games = nationGames[nationId];

  if (!games || games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3 text-neutral-400">
        <i className="fa-solid fa-trophy text-4xl opacity-30" />
        <p className="text-sm font-medium">No games scheduled</p>
      </div>
    );
  }

  const live = games.filter((g) => g.status === "LIVE");
  const upcoming = games.filter((g) => g.status === "TODAY" || g.status === "UPCOMING");
  const past = games.filter((g) => g.status === "FINAL");

  return (
    <div className="flex flex-col gap-6 px-4 py-4">
      {live.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Live Now
          </h3>
          <div className="flex flex-col gap-4">
            {live.map((g) => <GameCard key={g.id} game={toFlatGame(g, nationId)} onClick={() => {}} />)}
          </div>
        </section>
      )}
      {upcoming.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Upcoming
          </h3>
          <div className="flex flex-col gap-4">
            {upcoming.map((g) => <GameCard key={g.id} game={toFlatGame(g, nationId)} onClick={() => {}} />)}
          </div>
        </section>
      )}
      {past.length > 0 && (
        <section>
          <h3 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-3">
            Recent Results
          </h3>
          <div className="flex flex-col gap-4">
            {past.map((g) => <GameCard key={g.id} game={toFlatGame(g, nationId)} onClick={() => {}} />)}
          </div>
        </section>
      )}
    </div>
  );
}

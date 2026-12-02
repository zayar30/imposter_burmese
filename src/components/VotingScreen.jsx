export default function VotingScreen({ t, round, votes, voteFor, setPhase }) {
  const hasVotes = Object.values(votes).some(Boolean);
  return (
    <main className="app-shell">
      <header className="simple-header"><button onClick={() => setPhase("discussion")} aria-label="Back">‹</button><h1>{t.voting}</h1><span /></header>
      <p className="eyebrow">{t.whoImposter}</p>
      <div className="vote-list">{round.players.map((player) => (
        <div className="vote-row" key={player.name}><div className="avatar">{player.name.charAt(0)}</div><strong>{player.name}</strong><span>{votes[player.name] ?? 0} {t.votes}</span><button onClick={() => voteFor(player.name)}>{t.vote}</button></div>
      ))}</div>
      <button className="secondary-button skip-vote-button" onClick={() => setPhase("setup")}>{t.skip}</button>
      <button className="primary-button" onClick={() => setPhase("result")} disabled={!hasVotes}>{t.result}</button>
    </main>
  );
}

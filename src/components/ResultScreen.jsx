export default function ResultScreen({ t, language, votedPlayer, imposters, round, setPhase }) {
  return (
    <main className="app-shell centered">
      <p className="eyebrow">{language === "my" ? "ရလဒ်" : "Result"}</p>
      <div className={votedPlayer?.imposter ? "result-badge win" : "result-badge"}>{votedPlayer?.imposter ? "!" : "×"}</div>
      <h1 className="screen-title">{language === "my" ? `${votedPlayer?.name} ${t.selected}` : `${votedPlayer?.name} ${t.selected}`}</h1>
      <p className="result-copy">{votedPlayer?.imposter ? t.winner : t.loser}</p>
      <div className="answer-card"><span>{t.imposter}</span><strong>{imposters.map((player) => player.name).join("၊ ")}</strong><small>{t.secretLabel}: {round.secretWord}</small></div>
      <button className="primary-button" onClick={() => setPhase("setup")}>{t.playAgain}</button>
    </main>
  );
}

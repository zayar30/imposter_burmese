import Icon from "./Icon";

export default function CardsScreen({ t, round, cardIndex, cardHidden, setCardHidden, nextCard }) {
  const player = round.players[cardIndex];
  return (
    <main className="app-shell centered">
      <div className="progress"><span style={{ width: `${((cardIndex + 1) / round.players.length) * 100}%` }} /></div>
      <p className="eyebrow">{t.player} {cardIndex + 1}/{round.players.length}</p>
      <h1 className="screen-title">{player.name}</h1>
      <button className={cardHidden ? "secret-card" : "secret-card revealed"} onClick={() => setCardHidden(false)}>
        {cardHidden ? <><Icon name="eye" size={38} /><strong>{t.reveal}</strong></> : player.imposter ? <><p>{t.youAre}</p><strong className="imposter-text">{t.imposter}</strong><span>{t.unknownWord}</span><small className="hint-text">သဲလွန်စ: {round.hint}</small></> : <><p>{t.secretWord}</p><strong>{round.secretWord}</strong></>}
      </button>
      <button className="primary-button" onClick={nextCard} disabled={cardHidden}>{cardIndex === round.players.length - 1 ? t.discuss : t.next}</button>
    </main>
  );
}

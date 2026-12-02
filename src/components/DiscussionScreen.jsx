import Icon from "./Icon";

export default function DiscussionScreen({ t, seconds, setSeconds, setPhase }) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return (
    <main className="app-shell centered">
      <p className="eyebrow">{t.round} 1</p><h1 className="screen-title">{t.discussion}</h1>
      <div className="timer"><Icon name="clock" size={20} /><strong>{minutes}:{remainder.toString().padStart(2, "0")}</strong></div>
      <p className="hint">{t.hint}</p>
      <div className="discussion-actions"><button className="secondary-button" onClick={() => setSeconds((value) => value + 30)}>{t.addTime}</button><button className="primary-button" onClick={() => setPhase("voting")}>{t.vote}</button></div>
    </main>
  );
}

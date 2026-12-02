import { useEffect, useMemo, useState } from "react";
import { categories, wordHints } from "./data/burmeseWords";

const shuffle = (items) =>
  [...items].sort(() => Math.random() - 0.5);

const translations = {
  my: {
    players: "ကစားသမားများ",
    playersCount: "ယောက်",
    remove: "ဖယ်ရှားမည်",
    addPlayer: "+ ကစားသမားထပ်ထည့်မည်",
    ratio: "အတုအယောင် အချိုး",
    start: "ဂိမ်းစတင်မည်",
    player: "ကစားသမား",
    reveal: "နှိပ်၍ကြည့်ပါ",
    youAre: "သင်က",
    imposter: "အတုအယောင်",
    unknownWord: "စကားလုံးကို မသိပါ",
    secretWord: "လျှို့ဝှက်စကားလုံး",
    next: "နောက်ကစားသမား",
    discuss: "ဆွေးနွေးမည်",
    round: "အခန်း",
    discussion: "ဆွေးနွေးချိန်",
    hint: "အတုအယောင်ကို ရှာဖွေပါ",
    addTime: "+ ၃၀ စက္ကန့်",
    vote: "မဲပေးမည်",
    voting: "မဲပေးခြင်း",
    whoImposter: "ဘယ်သူက အတုအယောင်လဲ",
    votes: "မဲ",
    result: "ရလဒ်ကြည့်မည်",
    winner: "ကောင်းပြီ! အတုအယောင်ကို ရှာဖွေတွေ့ပြီ",
    loser: "မှားပါတယ်။ အတုအယောင်အမှန်က",
    secretLabel: "စကားလုံး",
    playAgain: "ထပ်မံကစားမည်",
    selected: "ကို ရွေးချယ်ခဲ့သည်",
    settings: "ဆက်တင်",
    language: "ဘာသာစကား",
    imposterCount: "အတုအယောင် အရေအတွက်",
    automatic: "အလိုအလျောက်",
    ratioInSettings: "အလိုအလျောက် အချိုး",
    close: "ပိတ်မည်",
    skip: "ကျော်မည်",
    customCount: "စိတ်ကြိုက် အရေအတွက်",
    noElimination: "မည်သူကိုမျှ မဖယ်ရှားခဲ့ပါ",
    skipped: "ရွေးချယ်မှုကို ကျော်ခဲ့သည်",
  },
  en: {
    players: "Players",
    playersCount: "players",
    remove: "Remove",
    addPlayer: "+ Add player",
    ratio: "Imposter ratio",
    start: "Start game",
    player: "Player",
    reveal: "Tap to reveal",
    youAre: "You are",
    imposter: "THE IMPOSTER",
    unknownWord: "You do not know the word",
    secretWord: "Secret word",
    next: "Next player",
    discuss: "Discuss",
    round: "Round",
    discussion: "Discussion time",
    hint: "Find the imposter",
    addTime: "+ 30 seconds",
    vote: "Vote",
    voting: "Voting",
    whoImposter: "Who is the imposter?",
    votes: "votes",
    result: "View result",
    winner: "Nice! The imposter was found",
    loser: "Wrong! The real imposter was",
    secretLabel: "Word",
    playAgain: "Play again",
    selected: "was selected",
    settings: "Settings",
    language: "Language",
    imposterCount: "Imposter count",
    automatic: "Automatic",
    ratioInSettings: "Automatic ratio",
    close: "Close",
    skip: "Skip",
    customCount: "Custom count",
    noElimination: "No player was eliminated",
    skipped: "Voting was skipped",
  },
};

function Icon({ name, size = 20 }) {
  const paths = {
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM12 6v6l4 2",
    settings: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.86 1.86-.06-.06A1.7 1.7 0 0 0 16 18.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V20h-2.64v-.1A1.7 1.7 0 0 0 10.8 18.3a1.7 1.7 0 0 0-1-.6 1.7 1.7 0 0 0-1.88.34l-.06.06-1.86-1.86.06-.06A1.7 1.7 0 0 0 6.4 14.3a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H4.6v-2.64h.1A1.7 1.7 0 0 0 6.3 9.1a1.7 1.7 0 0 0 .6-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06L8.36 4.3l.06.06A1.7 1.7 0 0 0 10.3 4.7a1.7 1.7 0 0 0 1-.6 1.7 1.7 0 0 0 .4-1.1v-.1h2.64v.1A1.7 1.7 0 0 0 15.5 4.7a1.7 1.7 0 0 0 1 .6 1.7 1.7 0 0 0 1.88-.34l.06-.06 1.86 1.86-.06.06A1.7 1.7 0 0 0 19.6 8.7a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.1v2.64h-.1A1.7 1.7 0 0 0 19.6 14a1.7 1.7 0 0 0-.2 1Z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export default function App() {
  const [phase, setPhase] = useState("setup");
  const [language, setLanguage] = useState("my");
  const [players, setPlayers] = useState(["ကလေး ၁", "ကလေး ၂", "ကလေး ၃"]);
  const [imposterCountMode, setImposterCountMode] = useState("auto");
  const [customImposterCount, setCustomImposterCount] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [seconds, setSeconds] = useState(180);
  const [round, setRound] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardHidden, setCardHidden] = useState(true);
  const [votes, setVotes] = useState({});
  const [skipVotes, setSkipVotes] = useState(0);
  const t = translations[language];

  useEffect(() => {
    if (phase !== "discussion" || seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [phase, seconds]);

  const selectedNames = useMemo(
    () => round?.players?.map((player) => player.name) ?? [],
    [round],
  );

  const updatePlayer = (index, value) => {
    setPlayers((current) => current.map((name, i) => (i === index ? value : name)));
  };

  const changeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage);
    setPlayers((current) => {
      const isDefaultNames = current.every((name, index) =>
        name === `ကလေး ${index + 1}` || name === `Player ${index + 1}`,
      );
      if (!isDefaultNames) return current;
      return current.map((_, index) =>
        nextLanguage === "en" ? `Player ${index + 1}` : `ကလေး ${index + 1}`,
      );
    });
  };

  const addPlayer = () => setPlayers((current) => [
    ...current,
    language === "en" ? `Player ${current.length + 1}` : `ကလေး ${current.length + 1}`,
  ]);

  const removePlayer = (index) => {
    if (players.length <= 3) return;
    setPlayers((current) => current.filter((_, i) => i !== index));
  };

  const startRound = () => {
    const names = players.map((name) => name.trim()).filter(Boolean);
    if (names.length < 3) return;
    const imposterCount = imposterCountMode === "auto"
      ? Math.min(Math.max(1, Math.floor(names.length / 4)), names.length - 2)
      : imposterCountMode === "custom"
        ? Math.min(Math.max(1, Number(customImposterCount) || 1), names.length - 2)
        : Math.min(Number(imposterCountMode), names.length - 2);
    const imposters = new Set(
      shuffle(names.map((_, index) => index)).slice(0, imposterCount),
    );
    const words = Object.values(categories).flat();
    const secretWord = words[Math.floor(Math.random() * words.length)];
    setRound({
      players: names.map((name, index) => ({
        name,
        imposter: imposters.has(index),
      })),
      secretWord,
      hint: wordHints[secretWord] ?? "အနီးတဝိုက်တွင် တွေ့ရတတ်သော အရာ",
    });
    setCardIndex(0);
    setCardHidden(true);
    setVotes({});
    setSkipVotes(0);
    setSeconds(180);
    setPhase("cards");
  };

  const nextCard = () => {
    setCardHidden(true);
    if (cardIndex >= round.players.length - 1) {
      setPhase("discussion");
    } else {
      setCardIndex((value) => value + 1);
    }
  };

  const voteFor = (name) => setVotes((current) => ({ ...current, [name]: (current[name] ?? 0) + 1 }));

  const votedOut = useMemo(() => {
    if (!selectedNames.length) return null;
    return [...selectedNames].sort((a, b) => (votes[b] ?? 0) - (votes[a] ?? 0))[0];
  }, [selectedNames, votes]);

  if (phase === "setup") {
    return (
      <main className="app-shell">
        <header className="brand">
          <div className="brand-mark"><Icon name="eye" size={26} /></div>
          <div>
            <h1>IMPOSTER</h1>
            <p>PARTY GAME</p>
          </div>
          <button className="settings-button" onClick={() => setShowSettings(true)} aria-label={t.settings}>
            <Icon name="settings" size={22} />
          </button>
        </header>

        <section className="card setup-card">
          <div className="section-title">
            <h2>{t.players}</h2>
            <span>{players.length} {t.playersCount}</span>
          </div>

          <div className="player-list">
            {players.map((name, index) => (
              <div className="player-row" key={index}>
                <div className="avatar">{index + 1}</div>
                <input
                  aria-label={`ကစားသမား ${index + 1}`}
                  value={name}
                  onChange={(event) => updatePlayer(index, event.target.value)}
                />
                {players.length > 3 && (
                  <button className="icon-button" onClick={() => removePlayer(index)} aria-label={t.remove}>×</button>
                )}
              </div>
            ))}
          </div>
          <button className="add-button" onClick={addPlayer}>{t.addPlayer}</button>
        </section>

        <section className="card setup-card">
          <h2>{t.imposterCount}</h2>
          <div className="option-grid count-options-main">
            {["auto", "1", "2", "3", "custom"].map((count) => (
              <button
                key={count}
                className={imposterCountMode === count ? "option active" : "option"}
                onClick={() => setImposterCountMode(count)}
              >
                {count === "auto" ? "Auto 1:4" : count === "custom" ? "#" : count}
              </button>
            ))}
          </div>
          {imposterCountMode === "custom" && (
            <div className="custom-count">
              <label htmlFor="custom-imposter-count">{t.customCount}</label>
              <input
                id="custom-imposter-count"
                type="number"
                min="1"
                max={Math.max(1, players.length - 2)}
                value={customImposterCount}
                onChange={(event) => setCustomImposterCount(event.target.value)}
              />
            </div>
          )}
        </section>

        <button className="primary-button" onClick={startRound}>{t.start}</button>

        {showSettings && (
          <div className="settings-backdrop" role="presentation" onMouseDown={() => setShowSettings(false)}>
            <section className="settings-sheet" role="dialog" aria-modal="true" aria-label={t.settings} onMouseDown={(event) => event.stopPropagation()}>
              <header className="settings-header">
                <h2>{t.settings}</h2>
                <button onClick={() => setShowSettings(false)} aria-label={t.close}>×</button>
              </header>

              <div className="setting-group">
                <h3>{t.language}</h3>
                <div className="option-grid language-options">
                  <button className={language === "my" ? "option active" : "option"} onClick={() => changeLanguage("my")}>မြန်မာ</button>
                  <button className={language === "en" ? "option active" : "option"} onClick={() => changeLanguage("en")}>English</button>
                </div>
              </div>

              <button className="primary-button" onClick={() => setShowSettings(false)}>{t.close}</button>
            </section>
          </div>
        )}
      </main>
    );
  }

  if (phase === "cards") {
    const player = round.players[cardIndex];
    return (
      <main className="app-shell centered">
        <div className="progress">
          <span style={{ width: `${((cardIndex + 1) / round.players.length) * 100}%` }} />
        </div>
        <p className="eyebrow">{t.player} {cardIndex + 1}/{round.players.length}</p>
        <h1 className="screen-title">{player.name}</h1>

        <button className={cardHidden ? "secret-card" : "secret-card revealed"} onClick={() => setCardHidden(false)}>
          {cardHidden ? (
            <>
              <Icon name="eye" size={38} />
              <strong>{t.reveal}</strong>
            </>
          ) : player.imposter ? (
            <>
              <p>{t.youAre}</p>
              <strong className="imposter-text">{t.imposter}</strong>
              <span>{t.unknownWord}</span>
              <small className="hint-text">သဲလွန်စ: {round.hint}</small>
            </>
          ) : (
            <>
              <p>{t.secretWord}</p>
              <strong>{round.secretWord}</strong>
            </>
          )}
        </button>

        <button className="primary-button" onClick={nextCard} disabled={cardHidden}>
          {cardIndex === round.players.length - 1 ? t.discuss : t.next}
        </button>
      </main>
    );
  }

  if (phase === "discussion") {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return (
      <main className="app-shell centered">
        <p className="eyebrow">{t.round} 1</p>
        <h1 className="screen-title">{t.discussion}</h1>
        <div className="timer">
          <Icon name="clock" size={20} />
          <strong>{minutes}:{remainder.toString().padStart(2, "0")}</strong>
        </div>
        <p className="hint">{t.hint}</p>
        <div className="discussion-actions">
          <button className="secondary-button" onClick={() => setSeconds((value) => value + 30)}>{t.addTime}</button>
          <button className="primary-button" onClick={() => setPhase("voting")}>{t.vote}</button>
        </div>
      </main>
    );
  }

  if (phase === "voting") {
    const hasVotes = Object.values(votes).some(Boolean) || skipVotes > 0;
    return (
      <main className="app-shell">
        <header className="simple-header">
          <button onClick={() => setPhase("discussion")} aria-label="Back">‹</button>
          <h1>{t.voting}</h1>
          <span />
        </header>
        <p className="eyebrow">{t.whoImposter}</p>
        <div className="vote-list">
          {round.players.map((player) => (
            <div className="vote-row" key={player.name}>
              <div className="avatar">{player.name.charAt(0)}</div>
              <strong>{player.name}</strong>
              <span>{votes[player.name] ?? 0} {t.votes}</span>
              <button onClick={() => voteFor(player.name)}>{t.vote}</button>
            </div>
          ))}
          <div className="vote-row skip-row">
            <div className="avatar">—</div>
            <strong>{t.skip}</strong>
            <span>{skipVotes} {t.votes}</span>
            <button onClick={() => setSkipVotes((value) => value + 1)}>{t.skip}</button>
          </div>
        </div>
        <button className="primary-button" onClick={() => setPhase("result")} disabled={!hasVotes}>
          {t.result}
        </button>
      </main>
    );
  }

  const highestPlayerVotes = Math.max(0, ...Object.values(votes));
  const skipped = skipVotes >= highestPlayerVotes && skipVotes > 0;
  const votedPlayer = skipped ? null : round.players.find((player) => player.name === votedOut);
  const imposters = round.players.filter((player) => player.imposter);
  return (
    <main className="app-shell centered">
      <p className="eyebrow">{language === "my" ? "ရလဒ်" : "Result"}</p>
      <div className={skipped || votedPlayer?.imposter ? "result-badge win" : "result-badge"}>
        {skipped ? "—" : votedPlayer?.imposter ? "!" : "×"}
      </div>
      <h1 className="screen-title">
        {skipped
          ? t.skipped
          : language === "my"
            ? `${votedPlayer?.name} ${t.selected}`
            : `${votedPlayer?.name} ${t.selected}`}
      </h1>
      <p className="result-copy">
        {skipped
          ? t.noElimination
          : votedPlayer?.imposter
            ? t.winner
            : t.loser}
      </p>
      <div className="answer-card">
        <span>{t.imposter}</span>
        <strong>{imposters.map((player) => player.name).join("၊ ")}</strong>
        <small>{t.secretLabel}: {round.secretWord}</small>
      </div>
      <button className="primary-button" onClick={() => setPhase("setup")}>{t.playAgain}</button>
    </main>
  );
}

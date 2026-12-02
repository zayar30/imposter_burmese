import { useEffect, useMemo, useState } from "react";
import { categories, hints } from "./data/burmeseWords";
import CardsScreen from "./components/CardsScreen";
import DiscussionScreen from "./components/DiscussionScreen";
import ResultScreen from "./components/ResultScreen";
import SetupScreen from "./components/SetupScreen";
import VotingScreen from "./components/VotingScreen";
import MultiplayerScreen from "./components/MultiplayerScreen";

const shuffle = (items) =>
  [...items].sort(() => Math.random() - 0.5);

const toMyanmarDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "၀၁၂၃၄၅၆၇၈၉"[Number(digit)]);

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
    more: "ပိုမိုရွေးရန်",
    increaseCount: "အရေအတွက်တိုးမည်",
    decreaseCount: "အရေအတွက်လျှော့မည်",
    validationTitle: "ဂိမ်းဆက်တင်ကို စစ်ဆေးပါ",
    needThreePlayers: "ကစားသမား အနည်းဆုံး ၃ ယောက် လိုအပ်ပါသည်။",
    invalidImposterCount: "အတုအယောင် အရေအတွက်ကို အပေါင်းကိန်းပြည့်ဖြင့် ထည့်ပါ။",
    impostersMustBeFewer: "အတုအယောင် အရေအတွက်သည် ကစားသမားအရေအတွက်ထက် နည်းရပါမည်။",
    twoNormalsRequired: "အတုအယောင်ရွေးပြီးနောက် ပုံမှန်ကစားသမား အနည်းဆုံး ၂ ယောက် ကျန်ရပါမည်။",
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
    more: "More",
    increaseCount: "Increase count",
    decreaseCount: "Decrease count",
    validationTitle: "Check game setup",
    needThreePlayers: "At least 3 players are required.",
    invalidImposterCount: "Enter a positive whole-number imposter count.",
    impostersMustBeFewer: "The imposter count must be less than the number of players.",
    twoNormalsRequired: "At least 2 normal players must remain.",
  },
};

export default function App() {
  const [phase, setPhase] = useState("setup");
  const [language, setLanguage] = useState("my");
  const [players, setPlayers] = useState(["ကလေး ၁", "ကလေး ၂", "ကလေး ၃"]);
  const [imposterCountMode, setImposterCountMode] = useState("1");
  const [customImposterCount, setCustomImposterCount] = useState(1);
  const [alert, setAlert] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showMultiplayer, setShowMultiplayer] = useState(false);
  const [seconds, setSeconds] = useState(180);
  const [round, setRound] = useState(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [cardHidden, setCardHidden] = useState(true);
  const [votes, setVotes] = useState({});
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
        name === `ကလေး ${toMyanmarDigits(index + 1)}` ||
        name === `ကလေး ${index + 1}` ||
        name === `Player ${index + 1}`,
      );
      if (!isDefaultNames) return current;
      return current.map((_, index) =>
        nextLanguage === "en"
          ? `Player ${index + 1}`
          : `ကလေး ${toMyanmarDigits(index + 1)}`,
      );
    });
  };

  const addPlayer = () => setPlayers((current) => [
    ...current,
    language === "en"
      ? `Player ${current.length + 1}`
      : `ကလေး ${toMyanmarDigits(current.length + 1)}`,
  ]);

  const removePlayer = (index) => {
    if (players.length <= 3) return;
    setPlayers((current) => current.filter((_, i) => i !== index));
  };

  const startRound = () => {
    const names = players.map((name) => name.trim()).filter(Boolean);
    if (names.length < 3) {
      setAlert({ title: t.validationTitle, message: t.needThreePlayers });
      return;
    }
    const imposterCount = Number(
      imposterCountMode === "custom" ? customImposterCount : imposterCountMode,
    );
    if (!Number.isInteger(imposterCount) || imposterCount < 1) {
      setAlert({ title: t.validationTitle, message: t.invalidImposterCount });
      return;
    }
    if (imposterCount >= names.length) {
      setAlert({ title: t.validationTitle, message: t.impostersMustBeFewer });
      return;
    }
    if (imposterCount > names.length - 2) {
      setAlert({ title: t.validationTitle, message: t.twoNormalsRequired });
      return;
    }
    const imposters = new Set(
      shuffle(names.map((_, index) => index)).slice(0, imposterCount),
    );
    const words = Object.values(categories).flat();
    const secretWord = words[Math.floor(Math.random() * words.length)];
    const wordCategory = Object.keys(categories).find((name) =>
      categories[name].includes(secretWord),
    );
    setRound({
      players: names.map((name, index) => ({
        name,
        imposter: imposters.has(index),
      })),
      secretWord,
      hint: hints[wordCategory]?.[secretWord] ?? "အနီးတဝိုက်တွင် တွေ့ရတတ်သော အရာ",
    });
    setCardIndex(0);
    setCardHidden(true);
    setVotes({});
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

  if (showMultiplayer) {
    return <MultiplayerScreen language={language} onBack={() => setShowMultiplayer(false)} />;
  }

  if (phase === "setup") {
    return (
      <SetupScreen
        t={t}
        language={language}
        players={players}
        imposterCountMode={imposterCountMode}
        customImposterCount={customImposterCount}
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        alert={alert}
        clearAlert={() => setAlert(null)}
        setImposterCountMode={setImposterCountMode}
        setCustomImposterCount={setCustomImposterCount}
        changeLanguage={changeLanguage}
        updatePlayer={updatePlayer}
        removePlayer={removePlayer}
        addPlayer={addPlayer}
        startRound={startRound}
        onMultiplayer={() => setShowMultiplayer(true)}
      />
    );
  }

  if (phase === "cards") {
    return (
      <CardsScreen
        t={t}
        round={round}
        cardIndex={cardIndex}
        cardHidden={cardHidden}
        setCardHidden={setCardHidden}
        nextCard={nextCard}
      />
    );
  }

  if (phase === "discussion") {
    return (
      <DiscussionScreen
        t={t}
        seconds={seconds}
        setSeconds={setSeconds}
        setPhase={setPhase}
      />
    );
  }

  if (phase === "voting") {
    return (
      <VotingScreen
        t={t}
        round={round}
        votes={votes}
        voteFor={voteFor}
        setPhase={setPhase}
      />
    );
  }

  const votedPlayer = round.players.find((player) => player.name === votedOut);
  const imposters = round.players.filter((player) => player.imposter);
  return (
    <ResultScreen
      t={t}
      language={language}
      votedPlayer={votedPlayer}
      imposters={imposters}
      round={round}
      setPhase={setPhase}
    />
  );
}

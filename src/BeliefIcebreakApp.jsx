import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import {
  PlayCircle,
  RotateCcw,
  Target,
  Heart,
  Users,
  Archive,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  Flower2,
  ExternalLink,
  Home,
  Compass,
  Sun,
  Moon,
  Star,
  Leaf,
  Shield,
  Brain,
  Smile,
  Coffee,
  Zap,
} from "lucide-react";
import { BRAND, CTA, LABELS, TYPES, QUESTIONS } from "@/config/diagnosis";

// 設定ファイルで文字列指定できるアイコン一覧
const ICONS = {
  Sparkles,
  Target,
  Heart,
  Users,
  Archive,
  Flower2,
  Home,
  Compass,
  Sun,
  Moon,
  Star,
  Leaf,
  Shield,
  Brain,
  Smile,
  Coffee,
  Zap,
};

const TYPE_KEYS = Object.keys(TYPES);

function TypeIcon({ name, className }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon className={className} />;
}

function calculateResult(answers) {
  const scores = Object.fromEntries(TYPE_KEYS.map((key) => [key, 0]));
  answers.forEach((type) => {
    if (scores[type] !== undefined) scores[type] += 1;
  });
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [primary, primaryScore] = ranked[0];
  const [secondary, secondaryScore] = ranked[1] || [null, 0];
  return { scores, primary, secondary, primaryScore, secondaryScore };
}

function ScoreBar({ label, value, max }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="text-stone-500">{value} / {max}</span>
      </div>
      <Progress value={(value / max) * 100} className="h-2" />
    </div>
  );
}

function CtaCard() {
  if (!CTA.url) return null;
  return (
    <div className="rounded-3xl border border-[#eadfce] p-5 bg-[#f4ece1] space-y-3">
      <div className="font-medium">{CTA.heading}</div>
      <p className="text-sm leading-6 text-stone-600">{CTA.body}</p>
      <Button asChild className="w-full rounded-2xl bg-stone-800 hover:bg-stone-700">
        <a href={CTA.url} target="_blank" rel="noopener noreferrer">
          {CTA.buttonLabel}
          <ExternalLink className="ml-2 h-4 w-4" />
        </a>
      </Button>
      {CTA.note && <div className="text-xs text-stone-500">{CTA.note}</div>}
    </div>
  );
}

export default function BeliefIcebreakApp() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    if (BRAND.documentTitle) document.title = BRAND.documentTitle;
  }, []);

  const finished = answers.length === QUESTIONS.length;
  const result = useMemo(() => (finished ? calculateResult(answers) : null), [answers, finished]);

  const handleAnswer = (type) => {
    const nextAnswers = [...answers, type];
    setAnswers(nextAnswers);
    if (current < QUESTIONS.length - 1) setCurrent(current + 1);
  };

  const handleRestart = () => {
    setStarted(false);
    setCurrent(0);
    setAnswers([]);
  };

  const progress = Math.round((answers.length / QUESTIONS.length) * 100);

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fcfbf8] to-[#f5f0ea] p-4 md:p-8 text-stone-800">
        <div className="mx-auto max-w-5xl grid gap-6 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-3">
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] overflow-hidden bg-white/90 backdrop-blur">
              <CardHeader className="p-8 md:p-10 space-y-5 bg-white/80">
                {BRAND.badge && <Badge className="w-fit rounded-full bg-[#efe6d8] text-stone-700">{BRAND.badge}</Badge>}
                <div className="space-y-3">
                  {BRAND.tagline && (
                    <div className="flex items-center gap-3 text-stone-500">
                      <Flower2 className="h-5 w-5" />
                      <span className="text-sm tracking-wide">{BRAND.tagline}</span>
                    </div>
                  )}
                  <CardTitle className="text-3xl md:text-5xl leading-tight font-medium">
                    {BRAND.title.map((line, i) => (
                      <React.Fragment key={line}>
                        {i > 0 && <br />}
                        {line}
                      </React.Fragment>
                    ))}
                  </CardTitle>
                  <CardDescription className="text-base md:text-lg leading-8 text-stone-600 max-w-2xl">
                    {BRAND.intro.before}
                    <span className="text-stone-800 font-medium">{BRAND.intro.strong}</span>
                    {BRAND.intro.after}
                  </CardDescription>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                    <div className="font-medium mb-2">{BRAND.positioning.heading}</div>
                    <p className="text-sm leading-6 text-stone-600">{BRAND.positioning.body}</p>
                  </div>
                  <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                    <div className="font-medium mb-2">{BRAND.flow.heading}</div>
                    <p className="text-sm leading-6 text-stone-600">{BRAND.flow.body}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-8 md:px-10 md:pb-10">
                <Button size="lg" className="rounded-2xl px-6 bg-stone-800 hover:bg-stone-700" onClick={() => setStarted(true)}>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  {BRAND.startButton}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="lg:col-span-2"
          >
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] h-full bg-white/90">
              <CardHeader className="p-6">
                <CardTitle className="text-xl font-medium">{BRAND.typesHeading}</CardTitle>
                <CardDescription className="text-stone-600">{BRAND.typesDescription}</CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-3">
                {Object.entries(TYPES).map(([key, item]) => {
                  return (
                    <div key={key} className="rounded-3xl border border-[#eadfce] p-4 bg-white">
                      <div className="flex gap-3">
                        <div className="rounded-2xl bg-[#f4ece1] p-2 h-fit text-stone-700"><TypeIcon name={item.icon} className="h-5 w-5" /></div>
                        <div>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-stone-600 mt-1">{item.theme}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  if (finished && result) {
    const primary = TYPES[result.primary];
    const secondary = result.secondary ? TYPES[result.secondary] : null;

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fcfbf8] to-[#f5f0ea] p-4 md:p-8 text-stone-800">
        <div className="mx-auto max-w-6xl grid gap-6 xl:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2">
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] overflow-hidden bg-white/90">
              <CardHeader className="p-8 md:p-10 bg-white/80 space-y-5">
                <Badge className="w-fit rounded-full bg-[#efe6d8] text-stone-700">{BRAND.resultBadge}</Badge>
                <div className="flex items-start gap-4">
                  <div className="rounded-3xl bg-[#f4ece1] p-3 text-stone-700"><TypeIcon name={primary.icon} className="h-8 w-8" /></div>
                  <div>
                    <CardTitle className="text-3xl md:text-4xl leading-tight font-medium">{primary.name}</CardTitle>
                    <CardDescription className="text-base md:text-lg mt-2 text-stone-600">{primary.theme}</CardDescription>
                  </div>
                </div>
                <p className="text-stone-700 leading-8">{primary.description}</p>
                <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                  <div className="font-medium mb-2">{LABELS.summary}</div>
                  <p className="text-stone-700 leading-7">{primary.short}</p>
                </div>
                {secondary && result.secondaryScore > 0 && (
                  <div className="rounded-3xl border border-[#eadfce] bg-white p-5">
                    <div className="text-sm text-stone-500 mb-1">{LABELS.secondary}</div>
                    <div className="font-medium">{secondary.name}</div>
                    <div className="text-sm text-stone-600 mt-1">{secondary.theme}</div>
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-8 md:p-10 space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                    <div className="flex items-center gap-2 font-medium mb-3"><CheckCircle2 className="h-5 w-5" /> {LABELS.daily}</div>
                    <ul className="space-y-2 text-sm text-stone-600 leading-6">
                      {primary.daily.map((item) => (
                        <li key={item}>・{item}</li>
                      ))}
                    </ul>
                  </div>
                  {primary.room && (
                    <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                      <div className="flex items-center gap-2 font-medium mb-3"><Archive className="h-5 w-5" /> {LABELS.room}</div>
                      <p className="text-sm text-stone-600 leading-7">{primary.room}</p>
                    </div>
                  )}
                </div>
                {primary.reframe && (
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-[#fbf7f1]">
                    <div className="font-medium mb-2">{LABELS.reframe}</div>
                    <p className="text-lg leading-8 text-stone-800">{primary.reframe}</p>
                  </div>
                )}
                {primary.spaceTip && (
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                    <div className="font-medium mb-2">{LABELS.spaceTip}</div>
                    <p className="text-stone-700 leading-7">{primary.spaceTip}</p>
                  </div>
                )}
                {primary.prompt && (
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                    <div className="flex items-center gap-2 font-medium mb-2"><MessageCircle className="h-5 w-5" /> {LABELS.prompt}</div>
                    <p className="text-stone-700">{primary.prompt}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] sticky top-6 bg-white/90">
              <CardHeader className="p-6">
                <CardTitle className="text-xl font-medium">{BRAND.scoreHeading}</CardTitle>
                <CardDescription className="text-stone-600">{BRAND.scoreDescription}</CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4">
                {TYPE_KEYS.map((key) => (
                  <ScoreBar
                    key={key}
                    label={TYPES[key].label || TYPES[key].name}
                    value={result.scores[key]}
                    max={QUESTIONS.length}
                  />
                ))}
                <CtaCard />
                <div className="rounded-3xl border border-[#eadfce] p-4 bg-[#fbf7f1] text-sm leading-6 text-stone-600">
                  {BRAND.disclaimer}
                </div>
                <Button variant="outline" className="w-full rounded-2xl border-[#d8c7b0]" onClick={handleRestart}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  {BRAND.restartButton}
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  const question = QUESTIONS[current];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fcfbf8] to-[#f5f0ea] p-4 md:p-8 text-stone-800">
      <div className="mx-auto max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] overflow-hidden bg-white/90">
              <CardHeader className="p-8 md:p-10 space-y-5 bg-white/80">
                <div className="flex items-center justify-between gap-4">
                  <Badge className="rounded-full bg-[#efe6d8] text-stone-700">Q{current + 1} / {QUESTIONS.length}</Badge>
                  <div className="text-sm text-stone-500">進捗 {progress}%</div>
                </div>
                <Progress value={progress} className="h-2" />
                <CardTitle className="text-2xl md:text-4xl leading-relaxed pt-2 font-medium">{question.text}</CardTitle>
                <CardDescription className="text-base text-stone-600">{BRAND.questionHint}</CardDescription>
              </CardHeader>
              <CardContent className="p-8 md:p-10 pt-0 bg-white/80">
                <div className="grid gap-3">
                  {question.options.map((option) => (
                    <button
                      key={option.text}
                      onClick={() => handleAnswer(option.type)}
                      className="w-full rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5 text-left transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
                    >
                      <div className="font-medium text-stone-800 leading-7">{option.text}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

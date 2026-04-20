import React, { useMemo, useState } from "react";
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
} from "lucide-react";

const BELIEFS = {
  worth: {
    name: "がんばりで価値を守るこころ",
    theme: "頑張っていない私は価値がない",
    icon: Sparkles,
    short: "努力や成果で自分の価値を保とうとしやすい心の前提",
    description:
      "ちゃんとやる、期待に応える、結果を出す。そんな姿勢で、これまで自分を守ってきた可能性があります。責任感や誠実さとして表れやすい一方で、休むことや受け取ることに、どこか落ち着かなさが出やすい傾向です。",
    daily: [
      "何もしていない時間に、少しそわそわしやすい",
      "褒められても『まだまだです』と返しやすい",
      "頑張ることで安心をつくろうとしやすい",
    ],
    room: '\u201cちゃんとして見える状態\u201dを保とうとがんばりすぎて、力尽きたあとに一気に散らかってしまうことがあります。',
    reframe: "頑張るから価値があるのではなく、私はそのままで大切な存在。",
    spaceTip: '今日は一つだけ、\u201c整える\u201dではなく\u201cゆるめる\u201d場所をつくってみる。',
    prompt: "最近、頑張っていない自分を許しにくかった場面はありますか？",
  },
  perfect: {
    name: "正しさで自分を守るこころ",
    theme: "失敗しないことが大事",
    icon: Target,
    short: "間違えないことを優先しやすい心の前提",
    description:
      "失敗を避けることで、自分を守ってきたこころの動きです。丁寧さや慎重さにつながる一方で、始める前に止まりやすい、選べない、決めきれないという形で現れることがあります。",
    daily: [
      "準備が整うまで動きにくい",
      "小さなミスを必要以上に引きずりやすい",
      "『正しいやり方』を探し続けやすい",
    ],
    room: "片づけでも『いちばん良い方法』を探し続けて、手が止まりやすくなります。",
    reframe: "完璧でなくていい。小さく試しながら、心地よい形を見つけていけばいい。",
    spaceTip: '正解を探すより、\u201c今の自分が少し楽になる整え方\u201dを一つ選んでみる。',
    prompt: "最近、『間違えたくない』が先に立って止まったことはありますか？",
  },
  selfless: {
    name: "人を優先してきたやさしさ",
    theme: "自分の望みより周りを優先すべき",
    icon: Heart,
    short: "本音よりも相手や場を優先しやすい心の前提",
    description:
      "空気を読む、相手を大切にする、役に立つ。そんな優しさを支えてきた前提です。ただその分、自分の望みがわからなくなったり、満たされなさが静かに積もりやすくなることがあります。",
    daily: [
      "『私はどちらでも大丈夫』と言いやすい",
      "頼まれると断りにくい",
      "本当の希望を後から自分でも見失いやすい",
    ],
    room: "自分が心地よい空間よりも、『人からどう見えるか』『家族がどう使うか』を優先しやすいです。",
    reframe: "私の望みも、大切にしていい。自分を満たすことは、わがままではない。",
    spaceTip: '部屋の中に一か所だけ、\u201c私のためだけの余白\u201dをつくってみる。',
    prompt: "最近、本当はどうしたかったのに飲み込んだことはありますか？",
  },
  burden: {
    name: "ひとりで抱えやすい責任感",
    theme: "人に迷惑をかけてはいけない",
    icon: Users,
    short: "頼るより自分で抱えやすい心の前提",
    description:
      "周りに負担をかけないようにと、自分を律してきたこころの前提です。思いやりや自立心として働く一方で、助けを受け取ることや、弱さを見せることが苦手になりやすい傾向があります。",
    daily: [
      "しんどくても『大丈夫です』と言いやすい",
      "相談する前に一人で抱え込みやすい",
      "お願いすることに気が引けやすい",
    ],
    room: "片づけも『自分で何とかしなきゃ』と一人でがんばり、途中で疲れ切りやすくなります。",
    reframe: "頼ることは迷惑ではなく、つながるためのやさしい行動でもある。",
    spaceTip: '\u201c全部やる\u201dではなく、\u201c今日はここまで\u201dを決めて、自分に余白を返してあげる。',
    prompt: "最近、頼ってよかったかもしれないのに、一人で抱えたことはありますか？",
  },
  holding: {
    name: "手放せないほど大切にしてきたこころ",
    theme: "手放すと大切なものまで失う",
    icon: Archive,
    short: "失う不安から持ち続けやすい心の前提",
    description:
      "モノ、思い出、関係、役割を大切にしてきたからこそ生まれやすい前提です。愛情深さの表れでもありますが、過去への執着や、選び直すことへのこわさとして現れることがあります。",
    daily: [
      "『いつか使うかも』で残しやすい",
      "思い出の品を選べずに止まりやすい",
      "終わることや変わることに不安が出やすい",
    ],
    room: '空間に\u201c今の私\u201dより、\u201cこれまでの私\u201dのモノが残りやすくなります。',
    reframe: "手放すことは失うことではなく、今の自分に合うものをやさしく選び直すこと。",
    spaceTip: '一気に手放さなくて大丈夫。\u201c今の私に合うか\u201dを一つだけ確かめてみる。',
    prompt: "何を失うのがこわくて、まだ持ち続けているものがありますか？",
  },
};

const QUESTIONS = [
  {
    id: 1,
    text: "やることが多い日ほど、こころの中で出やすい声はどれですか？",
    options: [
      { text: "ちゃんと成果を出さなきゃ", type: "worth" },
      { text: "ミスしないようにしなきゃ", type: "perfect" },
      { text: "周りを優先しなきゃ", type: "selfless" },
      { text: "人に頼らず自分でやらなきゃ", type: "burden" },
      { text: "今あるものを失わないようにしたい", type: "holding" },
    ],
  },
  {
    id: 2,
    text: "人から褒められたとき、一番近い反応はどれですか？",
    options: [
      { text: "もっと頑張らないと、と思う", type: "worth" },
      { text: "でもまだ完璧じゃない、と思う", type: "perfect" },
      { text: "自分より周りのおかげ、と思う", type: "selfless" },
      { text: "助けてもらった分を返さなきゃ、と思う", type: "burden" },
      { text: "うれしいけれど、変化するのが少しこわい", type: "holding" },
    ],
  },
  {
    id: 3,
    text: "片づけようと思ったとき、手が止まりやすいポイントは？",
    options: [
      { text: "ちゃんとやるなら時間を確保したい", type: "worth" },
      { text: "しっくりくる片づけ方が決まらない", type: "perfect" },
      { text: "家族や他人の都合が気になる", type: "selfless" },
      { text: "誰にも頼らず一人でやるべきと思う", type: "burden" },
      { text: "捨てたら後悔しそうで手が止まる", type: "holding" },
    ],
  },
  {
    id: 4,
    text: "しんどいときでも、つい言いがちな言葉はどれですか？",
    options: [
      { text: "まだ頑張れます", type: "worth" },
      { text: "もう少し整えてからにします", type: "perfect" },
      { text: "みんなが大丈夫ならそれでいいです", type: "selfless" },
      { text: "大丈夫です、迷惑をかけたくないので", type: "burden" },
      { text: "今はまだ変えないでおきます", type: "holding" },
    ],
  },
  {
    id: 5,
    text: "新しい一歩を踏み出す前に、ブレーキになりやすいものは？",
    options: [
      { text: "結果を出せるかな、という不安", type: "worth" },
      { text: "失敗しないかな、という不安", type: "perfect" },
      { text: "周りにどう思われるかな、という遠慮", type: "selfless" },
      { text: "誰かに負担をかけないかな、という心配", type: "burden" },
      { text: "今ある安心を失わないかな、というこわさ", type: "holding" },
    ],
  },
  {
    id: 6,
    text: "部屋や持ち物に、今の心の状態が出るとしたら近いのは？",
    options: [
      { text: "頑張りの証のような物が多い", type: "worth" },
      { text: "整いきらないと着手しにくい", type: "perfect" },
      { text: "自分より他人向けの空間になりやすい", type: "selfless" },
      { text: "一人で抱えて、散らかりをためやすい", type: "burden" },
      { text: "思い出や不安で手放せない物が残りやすい", type: "holding" },
    ],
  },
  {
    id: 7,
    text: "本当は休みたいとき、自分を止める声に近いのは？",
    options: [
      { text: "まだやれるでしょ", type: "worth" },
      { text: "ここまで終えてからにしよう", type: "perfect" },
      { text: "先に周りを優先しよう", type: "selfless" },
      { text: "私が抜けたら迷惑かも", type: "burden" },
      { text: "止まると何かを失いそう", type: "holding" },
    ],
  },
  {
    id: 8,
    text: "望む未来を思い描くとき、影で出てきやすい前提は？",
    options: [
      { text: "それに見合う自分でいなきゃ", type: "worth" },
      { text: "確実じゃないと進みにくい", type: "perfect" },
      { text: "自分の望みを前に出しにくい", type: "selfless" },
      { text: "周りに負担をかけそうで遠慮する", type: "burden" },
      { text: "今の安心を手放すのがこわい", type: "holding" },
    ],
  },
  {
    id: 9,
    text: "誰かに助けを求める場面で、一番近い気持ちはどれですか？",
    options: [
      { text: "自分でできないのは悔しい", type: "worth" },
      { text: "ちゃんと整理してから相談したい", type: "perfect" },
      { text: "相手の都合が気になって言いにくい", type: "selfless" },
      { text: "迷惑をかける気がして頼みづらい", type: "burden" },
      { text: "今の関係性が変わりそうでこわい", type: "holding" },
    ],
  },
  {
    id: 10,
    text: "今のあなたに、いちばん必要そうなテーマはどれですか？",
    options: [
      { text: "頑張らなくても価値があると感じること", type: "worth" },
      { text: "完璧でなくても動けること", type: "perfect" },
      { text: "自分の本音を先に聴くこと", type: "selfless" },
      { text: "安心して頼ること", type: "burden" },
      { text: "今の自分に合う形へ選び直すこと", type: "holding" },
    ],
  },
];

function calculateResult(answers) {
  const scores = { worth: 0, perfect: 0, selfless: 0, burden: 0, holding: 0 };
  answers.forEach((type) => {
    if (scores[type] !== undefined) scores[type] += 1;
  });
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [primary, primaryScore] = ranked[0];
  const [secondary, secondaryScore] = ranked[1];
  return { scores, primary, secondary, primaryScore, secondaryScore };
}

function ScoreBar({ label, value, max = 10 }) {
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

export default function BeliefIcebreakApp() {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);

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
                <Badge className="w-fit rounded-full bg-[#efe6d8] text-stone-700">体験会アイスブレイク 10分</Badge>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-stone-500">
                    <Flower2 className="h-5 w-5" />
                    <span className="text-sm tracking-wide">余白でこころと空間を美しく整える</span>
                  </div>
                  <CardTitle className="text-3xl md:text-5xl leading-tight font-medium">
                    深層心理から紐解く
                    <br />
                    心の前提チェック
                  </CardTitle>
                  <CardDescription className="text-base md:text-lg leading-8 text-stone-600 max-w-2xl">
                    何気ない選択の中には、
                    <span className="text-stone-800 font-medium">今のあなたを動かしている無意識の前提</span>
                    が隠れています。
                    このワークは、じぶんを縛る思い込みにやさしく気づき、
                    望む未来に向かうための小さな余白を見つけるための入口です。
                  </CardDescription>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                    <div className="font-medium mb-2">このワークの位置づけ</div>
                    <p className="text-sm leading-6 text-stone-600">
                      診断ではなく、自己受容と自己理解を深めるためのミニワークです。
                      今までのあなたを守ってきた心の前提に、やさしく光を当てていきます。
                    </p>
                  </div>
                  <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                    <div className="font-medium mb-2">おすすめの流れ</div>
                    <p className="text-sm leading-6 text-stone-600">
                      ひとりで回答 → 結果を見る → 2人組で一言シェア → 本編の
                      「無意識を味方にして理想を実現する」テーマへつなげる使い方がおすすめです。
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-8 pb-8 md:px-10 md:pb-10">
                <Button size="lg" className="rounded-2xl px-6 bg-stone-800 hover:bg-stone-700" onClick={() => setStarted(true)}>
                  <PlayCircle className="mr-2 h-5 w-5" />
                  はじめる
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
                <CardTitle className="text-xl font-medium">見つかる5つの心の前提</CardTitle>
                <CardDescription className="text-stone-600">どれも、これまでのあなたを守ってきた可能性のある大切な反応です。</CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-3">
                {Object.entries(BELIEFS).map(([key, item]) => {
                  const Icon = item.icon;
                  return (
                    <div key={key} className="rounded-3xl border border-[#eadfce] p-4 bg-white">
                      <div className="flex gap-3">
                        <div className="rounded-2xl bg-[#f4ece1] p-2 h-fit text-stone-700"><Icon className="h-5 w-5" /></div>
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
    const primary = BELIEFS[result.primary];
    const secondary = BELIEFS[result.secondary];
    const PrimaryIcon = primary.icon;

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#fcfbf8] to-[#f5f0ea] p-4 md:p-8 text-stone-800">
        <div className="mx-auto max-w-6xl grid gap-6 xl:grid-cols-3">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="xl:col-span-2">
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] overflow-hidden bg-white/90">
              <CardHeader className="p-8 md:p-10 bg-white/80 space-y-5">
                <Badge className="w-fit rounded-full bg-[#efe6d8] text-stone-700">今のあなたに出やすい心の前提</Badge>
                <div className="flex items-start gap-4">
                  <div className="rounded-3xl bg-[#f4ece1] p-3 text-stone-700"><PrimaryIcon className="h-8 w-8" /></div>
                  <div>
                    <CardTitle className="text-3xl md:text-4xl leading-tight font-medium">{primary.name}</CardTitle>
                    <CardDescription className="text-base md:text-lg mt-2 text-stone-600">{primary.theme}</CardDescription>
                  </div>
                </div>
                <p className="text-stone-700 leading-8">{primary.description}</p>
                <div className="rounded-3xl border border-[#eadfce] bg-[#fbf7f1] p-5">
                  <div className="font-medium mb-2">ひとことでいうと</div>
                  <p className="text-stone-700 leading-7">{primary.short}</p>
                </div>
                {result.secondaryScore > 0 && (
                  <div className="rounded-3xl border border-[#eadfce] bg-white p-5">
                    <div className="text-sm text-stone-500 mb-1">重なって出やすい傾向</div>
                    <div className="font-medium">{secondary.name}</div>
                    <div className="text-sm text-stone-600 mt-1">{secondary.theme}</div>
                  </div>
                )}
              </CardHeader>
              <CardContent className="p-8 md:p-10 space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                    <div className="flex items-center gap-2 font-medium mb-3"><CheckCircle2 className="h-5 w-5" /> 日常で出やすいかたち</div>
                    <ul className="space-y-2 text-sm text-stone-600 leading-6">
                      {primary.daily.map((item) => (
                        <li key={item}>・{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                    <div className="flex items-center gap-2 font-medium mb-3"><Archive className="h-5 w-5" /> 空間へのあらわれ方</div>
                    <p className="text-sm text-stone-600 leading-7">{primary.room}</p>
                  </div>
                </div>
                <div className="rounded-3xl border border-[#eadfce] p-5 bg-[#fbf7f1]">
                  <div className="font-medium mb-2">やさしい意味づけのしなおし</div>
                  <p className="text-lg leading-8 text-stone-800">{primary.reframe}</p>
                </div>
                <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                  <div className="font-medium mb-2">今のあなたに必要な余白</div>
                  <p className="text-stone-700 leading-7">{primary.spaceTip}</p>
                </div>
                <div className="rounded-3xl border border-[#eadfce] p-5 bg-white">
                  <div className="flex items-center gap-2 font-medium mb-2"><MessageCircle className="h-5 w-5" /> シェアのための問い</div>
                  <p className="text-stone-700">{primary.prompt}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="rounded-[30px] shadow-sm border-[#eadfce] sticky top-6 bg-white/90">
              <CardHeader className="p-6">
                <CardTitle className="text-xl font-medium">スコア</CardTitle>
                <CardDescription className="text-stone-600">一つだけでなく、いくつかの前提が重なっていることも自然です。</CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-0 space-y-4">
                <ScoreBar label="がんばりで価値を守る" value={result.scores.worth} />
                <ScoreBar label="正しさで自分を守る" value={result.scores.perfect} />
                <ScoreBar label="人を優先してきたやさしさ" value={result.scores.selfless} />
                <ScoreBar label="ひとりで抱えやすい責任感" value={result.scores.burden} />
                <ScoreBar label="手放せないほど大切にしてきた" value={result.scores.holding} />
                <div className="rounded-3xl border border-[#eadfce] p-4 bg-[#fbf7f1] text-sm leading-6 text-stone-600">
                  この結果は、今の傾向をやさしく可視化するためのものです。
                  良い悪いを決めるためではなく、自己受容と自己理解を深めるための入口として使ってください。
                </div>
                <Button variant="outline" className="w-full rounded-2xl border-[#d8c7b0]" onClick={handleRestart}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  もう一度試す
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
                  <Badge className="rounded-full bg-[#efe6d8] text-stone-700">Q{question.id} / {QUESTIONS.length}</Badge>
                  <div className="text-sm text-stone-500">進捗 {progress}%</div>
                </div>
                <Progress value={progress} className="h-2" />
                <CardTitle className="text-2xl md:text-4xl leading-relaxed pt-2 font-medium">{question.text}</CardTitle>
                <CardDescription className="text-base text-stone-600">深く考えすぎず、いちばん近いものを選んでください。</CardDescription>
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

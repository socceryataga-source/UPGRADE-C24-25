const QUESTION_SETS = [
  {
    "id": "upgrade-15",
    "label": "第15回 ①＋③",
    "title": "形容詞の語法／形容詞・副詞の語法",
    "range": "UPGRADE 24・25",
    "questions": [
      {
        "id": 1,
        "sourceSet": "①",
        "sourceNo": 4,
        "text": "Even expensive clothes won't last forever; they are （　） to wear out sooner or later.",
        "choices": [
          "about",
          "finally",
          "owing",
          "bound"
        ],
        "answer": 3,
        "translation": "高価な服でさえ永遠にはもたない。遅かれ早かれすり切れる運命にある。",
        "tip": "be bound to V = 「きっとVする／Vする運命にある」。",
        "selectIncorrect": false
      },
      {
        "id": 2,
        "sourceSet": "①",
        "sourceNo": 5,
        "text": "This problem is easy to （　）.",
        "choices": [
          "solve it",
          "solve",
          "be solved",
          "solution"
        ],
        "answer": 1,
        "translation": "この問題は解きやすい。",
        "tip": "S is easy to V では、主語 S が V の目的語になるので it は不要。",
        "selectIncorrect": false
      },
      {
        "id": 3,
        "sourceSet": "①",
        "sourceNo": 6,
        "text": "This river is dangerous to （　） even in the summer.",
        "choices": [
          "have swum",
          "swim in",
          "swim it",
          "swimming"
        ],
        "answer": 1,
        "translation": "この川は夏でさえ泳ぐには危険だ。",
        "tip": "S is dangerous to V の形。river なので swim in the river → swim in。",
        "selectIncorrect": false
      },
      {
        "id": 4,
        "sourceSet": "①",
        "sourceNo": 7,
        "text": "I’m sorry, Mr. Whistler, but we won’t be （　） to repair your washing machine. It’s too old!",
        "choices": [
          "able",
          "possible",
          "suitable",
          "capable"
        ],
        "answer": 0,
        "translation": "申し訳ありませんが、その洗濯機は古すぎて修理できません。",
        "tip": "be able to V = 「Vできる」。possible は人を主語にして *We are possible to V* とはしない。",
        "selectIncorrect": false
      },
      {
        "id": 5,
        "sourceSet": "①",
        "sourceNo": 8,
        "text": "This crane is （　） up to 30 tons.",
        "choices": [
          "capable to lift",
          "capable of lifting",
          "possible to lift",
          "impossible to lift"
        ],
        "answer": 1,
        "translation": "このクレーンは最大30トンまで持ち上げることができる。",
        "tip": "be capable of -ing = 「〜する能力がある」。",
        "selectIncorrect": false
      },
      {
        "id": 6,
        "sourceSet": "①",
        "sourceNo": 9,
        "text": "It is stupid （　） him to behave like that among the crowd.",
        "choices": [
          "with",
          "on",
          "of",
          "at"
        ],
        "answer": 2,
        "translation": "人混みの中であのように振る舞うとは、彼は愚かだ。",
        "tip": "It is + 人の性質を表す形容詞 + of + 人 + to V。stupid / kind / careless など。",
        "selectIncorrect": false
      },
      {
        "id": 7,
        "sourceSet": "①",
        "sourceNo": 10,
        "text": "I have nothing to do today. I'm （　）.",
        "choices": [
          "bored",
          "boring",
          "bore",
          "boredom"
        ],
        "answer": 0,
        "translation": "今日はすることが何もない。退屈している。",
        "tip": "人の感情は bored、「退屈させるようなもの」は boring。",
        "selectIncorrect": false
      },
      {
        "id": 8,
        "sourceSet": "①",
        "sourceNo": 11,
        "text": "I'll be extremely （　） to see you again next week.",
        "choices": [
          "pleasant",
          "please",
          "pleased",
          "pleasing"
        ],
        "answer": 2,
        "translation": "来週またあなたに会えるのをとてもうれしく思います。",
        "tip": "be pleased to V = 「Vしてうれしい」。",
        "selectIncorrect": false
      },
      {
        "id": 9,
        "sourceSet": "①",
        "sourceNo": 12,
        "text": "Boats that leave at ten every morning provide a （　） and relaxing trip across the lake.",
        "choices": [
          "pleasant",
          "pleasantly",
          "pleased",
          "pleasure"
        ],
        "answer": 0,
        "translation": "毎朝10時に出る船は、湖を渡る快適でくつろげる旅を提供する。",
        "tip": "名詞 trip を修飾するので形容詞 pleasant。",
        "selectIncorrect": false
      },
      {
        "id": 10,
        "sourceSet": "①",
        "sourceNo": 13,
        "text": "He talked on and on as if thoroughly （　） with the fact that he was dominating the meeting.",
        "choices": [
          "satisfy",
          "satisfying",
          "satisfied",
          "satisfactory"
        ],
        "answer": 2,
        "translation": "彼は会議を自分が支配していることにすっかり満足しているかのように延々と話した。",
        "tip": "人が満足している → be satisfied with A。",
        "selectIncorrect": false
      },
      {
        "id": 11,
        "sourceSet": "①",
        "sourceNo": 14,
        "text": "He and his brother are so （　） that they could hardly be distinguished.",
        "choices": [
          "alike",
          "like",
          "liked",
          "likely"
        ],
        "answer": 0,
        "translation": "彼と彼の兄弟はとてもよく似ていて、ほとんど見分けがつかなかった。",
        "tip": "alike = 「よく似て」。補語として使う。like は通常前置詞。",
        "selectIncorrect": false
      },
      {
        "id": 12,
        "sourceSet": "①",
        "sourceNo": 15,
        "text": "The （　） speaker was not so eloquent as the former.",
        "choices": [
          "late",
          "later",
          "latter",
          "last"
        ],
        "answer": 2,
        "translation": "後者の話者は前者ほど雄弁ではなかった。",
        "tip": "the former = 「前者」、the latter = 「後者」。",
        "selectIncorrect": false
      },
      {
        "id": 13,
        "sourceSet": "①",
        "sourceNo": 16,
        "text": "This is the best thing （　）.",
        "choices": [
          "imaginable",
          "imaginative",
          "imagine",
          "imagining"
        ],
        "answer": 0,
        "translation": "これは想像しうる最高のものだ。",
        "tip": "imaginable = 「想像できる」。the best thing imaginable のように後置修飾できる。",
        "selectIncorrect": false
      },
      {
        "id": 14,
        "sourceSet": "①",
        "sourceNo": 17,
        "text": "They are willing to pay him （　） salary of as much as $1.5 million.",
        "choices": [
          "a cheap",
          "a costly",
          "an expensive",
          "a high"
        ],
        "answer": 3,
        "translation": "彼らは彼に最大150万ドルもの高額な給料を払うつもりだ。",
        "tip": "salary の高低は high / low で表す。expensive salary とは言わない。",
        "selectIncorrect": false
      },
      {
        "id": 15,
        "sourceSet": "①",
        "sourceNo": 18,
        "text": "I phoned Mary, but the line was （　）. So I had to call again later.",
        "choices": [
          "busy",
          "full",
          "off",
          "taken"
        ],
        "answer": 0,
        "translation": "メアリーに電話したが、話し中だったので、あとでもう一度かけなければならなかった。",
        "tip": "The line is busy. = 「電話が話し中だ」。",
        "selectIncorrect": false
      },
      {
        "id": 16,
        "sourceSet": "①",
        "sourceNo": 19,
        "text": "A: I don't think he will come tomorrow.\nB: I don't think so （　）.",
        "choices": [
          "anyway",
          "too",
          "neither",
          "either"
        ],
        "answer": 3,
        "translation": "A：彼は明日来ないと思う。\nB：私もそうは思わない。",
        "tip": "否定文の「〜もまた」は either。",
        "selectIncorrect": false
      },
      {
        "id": 17,
        "sourceSet": "①",
        "sourceNo": 20,
        "text": "I met her yesterday. In fact, I had met her two days （　）, too.",
        "choices": [
          "ago",
          "before",
          "past",
          "after"
        ],
        "answer": 1,
        "translation": "私は昨日彼女に会った。実は、その2日前にも彼女に会っていた。",
        "tip": "過去のある時点を基準に「その〜前」は before。ago は今を基準にする。",
        "selectIncorrect": false
      },
      {
        "id": 18,
        "sourceSet": "①",
        "sourceNo": 21,
        "text": "His report was written in （　） manner that I refused to read it.",
        "choices": [
          "a so careless",
          "such careless a",
          "so careless a",
          "a such careless"
        ],
        "answer": 2,
        "translation": "彼の報告書はあまりにも不注意な書き方だったので、私は読むのを拒んだ。",
        "tip": "so + 形容詞 + a + 単数名詞 + that ... の語順。",
        "selectIncorrect": false
      },
      {
        "id": 19,
        "sourceSet": "①",
        "sourceNo": 22,
        "text": "The new electric car is （　） as gasoline-powered ones of the same size.",
        "choices": [
          "a fast as vehicle",
          "as a fast vehicle",
          "as a vehicle fast",
          "as fast a vehicle"
        ],
        "answer": 3,
        "translation": "その新しい電気自動車は、同じ大きさのガソリン車と同じくらい速い乗り物だ。",
        "tip": "as + 形容詞 + a + 名詞 + as ... の語順。",
        "selectIncorrect": false
      },
      {
        "id": 20,
        "sourceSet": "①",
        "sourceNo": 23,
        "text": "They caught （　）.",
        "choices": [
          "an elephant alive",
          "a live elephant",
          "an alive elephant",
          "a living elephant"
        ],
        "answer": 2,
        "translation": "彼らは生きたゾウを捕まえた。",
        "tip": "不適切なのは an alive elephant。alive は通常、名詞の前には置かない。",
        "selectIncorrect": true
      },
      {
        "id": 21,
        "sourceSet": "③",
        "sourceNo": 4,
        "text": "Even expensive clothes won't last forever; they are （　） to wear out sooner or later.",
        "choices": [
          "about",
          "finally",
          "owing",
          "bound"
        ],
        "answer": 3,
        "translation": "高価な服でさえ永遠にはもたない。遅かれ早かれすり切れる運命にある。",
        "tip": "be bound to V = 「きっとVする／Vする運命にある」。",
        "selectIncorrect": false
      },
      {
        "id": 22,
        "sourceSet": "③",
        "sourceNo": 5,
        "text": "（　） to read all the books on the list.",
        "choices": [
          "We are necessary",
          "It is necessary that",
          "It is necessary for us",
          "We are in need"
        ],
        "answer": 2,
        "translation": "私たちがリストの本をすべて読むことが必要だ。",
        "tip": "It is necessary for 人 to V = 「人がVすることが必要だ」。",
        "selectIncorrect": false
      },
      {
        "id": 23,
        "sourceSet": "③",
        "sourceNo": 6,
        "text": "This book is worth （　）.",
        "choices": [
          "read",
          "to read",
          "to be read",
          "reading"
        ],
        "answer": 3,
        "translation": "この本は読む価値がある。",
        "tip": "be worth -ing = 「〜する価値がある」。",
        "selectIncorrect": false
      },
      {
        "id": 24,
        "sourceSet": "③",
        "sourceNo": 7,
        "text": "Her speech is worth （　）.",
        "choices": [
          "to listen",
          "listening",
          "listening to",
          "to be listened to"
        ],
        "answer": 2,
        "translation": "彼女のスピーチは聞く価値がある。",
        "tip": "listen は自動詞なので be worth listening to。",
        "selectIncorrect": false
      },
      {
        "id": 25,
        "sourceSet": "③",
        "sourceNo": 8,
        "text": "It was careless of him （　） his car unlocked.",
        "choices": [
          "leave",
          "to leave",
          "leaving",
          "left"
        ],
        "answer": 1,
        "translation": "車に鍵をかけずにしておくとは、彼は不注意だった。",
        "tip": "It is careless of 人 to V = 「Vするとは人は不注意だ」。",
        "selectIncorrect": false
      },
      {
        "id": 26,
        "sourceSet": "③",
        "sourceNo": 9,
        "text": "It is necessary that （　） it.",
        "choices": [
          "you do",
          "you might do",
          "you must do",
          "you may do"
        ],
        "answer": 0,
        "translation": "あなたがそれをすることが必要だ。",
        "tip": "It is necessary that S (should) V。should を省略すると動詞原形。",
        "selectIncorrect": false
      },
      {
        "id": 27,
        "sourceSet": "③",
        "sourceNo": 10,
        "text": "What happened? （　）, Mary.",
        "choices": [
          "You sound exciting",
          "You sound excited",
          "You are sounding excited",
          "It sounds excitement"
        ],
        "answer": 1,
        "translation": "どうしたの、メアリー。興奮しているように聞こえるよ。",
        "tip": "sound + 形容詞。人が興奮しているので excited。",
        "selectIncorrect": false
      },
      {
        "id": 28,
        "sourceSet": "③",
        "sourceNo": 11,
        "text": "I have nothing to do today. I'm （　）.",
        "choices": [
          "bored",
          "boring",
          "bore",
          "boredom"
        ],
        "answer": 0,
        "translation": "今日はすることが何もない。退屈している。",
        "tip": "人の感情は bored。",
        "selectIncorrect": false
      },
      {
        "id": 29,
        "sourceSet": "③",
        "sourceNo": 12,
        "text": "Boats that leave at ten every morning provide a （　） and relaxing trip across the lake.",
        "choices": [
          "pleasant",
          "pleasantly",
          "pleased",
          "pleasure"
        ],
        "answer": 0,
        "translation": "毎朝10時に出る船は、湖を渡る快適でくつろげる旅を提供する。",
        "tip": "trip を修飾する形容詞 pleasant。",
        "selectIncorrect": false
      },
      {
        "id": 30,
        "sourceSet": "③",
        "sourceNo": 13,
        "text": "He talked on and on as if thoroughly （　） with the fact that he was dominating the meeting.",
        "choices": [
          "satisfy",
          "satisfying",
          "satisfied",
          "satisfactory"
        ],
        "answer": 2,
        "translation": "彼は会議を自分が支配していることにすっかり満足しているかのように延々と話した。",
        "tip": "be satisfied with A = 「Aに満足している」。",
        "selectIncorrect": false
      },
      {
        "id": 31,
        "sourceSet": "③",
        "sourceNo": 14,
        "text": "Please take care of these （　） girls.",
        "choices": [
          "lonely",
          "alone",
          "sole",
          "only"
        ],
        "answer": 0,
        "translation": "この孤独な少女たちの世話をしてください。",
        "tip": "lonely = 「孤独な」。alone は通常、名詞の前では使わない。",
        "selectIncorrect": false
      },
      {
        "id": 32,
        "sourceSet": "③",
        "sourceNo": 15,
        "text": "He and his brother are so （　） that they could hardly be distinguished.",
        "choices": [
          "alike",
          "like",
          "liked",
          "likely"
        ],
        "answer": 0,
        "translation": "彼と彼の兄弟はとてもよく似ていて、ほとんど見分けがつかなかった。",
        "tip": "alike は補語として「似ている」。",
        "selectIncorrect": false
      },
      {
        "id": 33,
        "sourceSet": "③",
        "sourceNo": 16,
        "text": "My body is very （　） to medicine and any kind of medical treatment.",
        "choices": [
          "sensational",
          "senseless",
          "sensible",
          "sensitive"
        ],
        "answer": 3,
        "translation": "私の体は薬やあらゆる医療処置にとても敏感だ。",
        "tip": "be sensitive to A = 「Aに敏感である」。",
        "selectIncorrect": false
      },
      {
        "id": 34,
        "sourceSet": "③",
        "sourceNo": 17,
        "text": "The （　） speaker was not so eloquent as the former.",
        "choices": [
          "late",
          "later",
          "latter",
          "last"
        ],
        "answer": 2,
        "translation": "後者の話者は前者ほど雄弁ではなかった。",
        "tip": "former / latter = 「前者／後者」。",
        "selectIncorrect": false
      },
      {
        "id": 35,
        "sourceSet": "③",
        "sourceNo": 18,
        "text": "（　） people make up about 98 percent of the whole population.",
        "choices": [
          "Literal",
          "Literary",
          "Literature",
          "Literate"
        ],
        "answer": 3,
        "translation": "読み書きのできる人々が全人口の約98％を占める。",
        "tip": "literate = 「読み書きのできる」。literary = 「文学の」。",
        "selectIncorrect": false
      },
      {
        "id": 36,
        "sourceSet": "③",
        "sourceNo": 19,
        "text": "The Mona Lisa is a （　） work of art, so it is displayed behind a thick pane of glass in the museum.",
        "choices": [
          "valueless",
          "worthless",
          "priceless",
          "penniless"
        ],
        "answer": 2,
        "translation": "モナ・リザは非常に貴重な美術品なので、博物館では厚いガラス越しに展示されている。",
        "tip": "priceless = 「値段がつけられないほど貴重な」。worthless は「価値がない」。",
        "selectIncorrect": false
      },
      {
        "id": 37,
        "sourceSet": "③",
        "sourceNo": 20,
        "text": "The traffic was so （　） that we couldn't be on time for the airplane.",
        "choices": [
          "large",
          "heavy",
          "great",
          "big"
        ],
        "answer": 1,
        "translation": "交通渋滞がひどくて、飛行機に間に合わなかった。",
        "tip": "heavy traffic = 「交通量が多い／ひどい渋滞」。",
        "selectIncorrect": false
      },
      {
        "id": 38,
        "sourceSet": "③",
        "sourceNo": 21,
        "text": "The car （　） hit the man standing at the corner.",
        "choices": [
          "nearly",
          "near",
          "close",
          "closely"
        ],
        "answer": 0,
        "translation": "その車は角に立っていた男性を危うくひきそうになった。",
        "tip": "nearly = 「ほとんど／危うく」。closely = 「注意深く／密接に」。",
        "selectIncorrect": false
      },
      {
        "id": 39,
        "sourceSet": "③",
        "sourceNo": 22,
        "text": "I can eat （　） anything, but I don't like hot food very much.",
        "choices": [
          "all of",
          "almost",
          "hardly",
          "rarely"
        ],
        "answer": 1,
        "translation": "私はほとんど何でも食べられるが、辛い食べ物はあまり好きではない。",
        "tip": "almost + everything/anything = 「ほとんどすべて／ほとんど何でも」。",
        "selectIncorrect": false
      },
      {
        "id": 40,
        "sourceSet": "③",
        "sourceNo": 23,
        "text": "They caught （　）.",
        "choices": [
          "an elephant alive",
          "a live elephant",
          "an alive elephant",
          "a living elephant"
        ],
        "answer": 2,
        "translation": "彼らは生きたゾウを捕まえた。",
        "tip": "不適切なのは an alive elephant。alive は通常、名詞の前には置かない。",
        "selectIncorrect": true
      }
    ]
  }
];

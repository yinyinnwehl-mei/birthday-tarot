async function showCard() {
  const form = document.getElementById("birthday-form");
  const resultBox = document.getElementById("result");

  const cards = [
    {
      name: "愚者",
      meaning:
        "愚者は、まだ何にも縛られていない可能性そのものを表すカードです。先のことを恐れず、まっさらな気持ちで新しい挑戦に踏み出すタイミングを示しています。今のあなたには、計画を完璧にしてから動くよりも、まず一歩を踏み出す軽やかさが必要かもしれません。",
    },
    {
      name: "魔術師",
      meaning:
        "魔術師は、あなたがすでに必要な道具や才能を持っていることを教えてくれます。あとはそれをどう組み合わせ、実行に移すかだけです。集中力と意志の力があれば、思い描いたことを現実にできる時期です",
    },
    {
      name: "女教皇",
      meaning:
        "女教皇は、答えを外側ではなく自分の内側に求めるよう促します。今はすぐに行動するより、静かに耳を澄まし、直感が伝えるメッセージを信じるべき時かもしれません。焦らず内面と向き合うことで見えてくるものがあります。",
    },
    {
      name: "女帝",
      meaning:
        "女帝は豊穣と母性のエネルギーを象徴します。自分自身や周囲の人への優しさ、そして創造的な活動から得られる満足感が鍵となります。自分を大切に育むことが、豊かさを引き寄せる第一歩です。",
    },
    {
      name: "皇帝",
      meaning:
        "皇帝は、しっかりとした構造やルールを築くことの大切さを示します。感情に流されず、計画性と責任感を持って物事に取り組むことで、長く続く安定を手に入れられるでしょう。",
    },
    {
      name: "教皇",
      meaning:
        "教皇は、経験豊かな人からの助言や、確立された知恵から学ぶことの価値を教えてくれます。一人で抱え込まず、信頼できる人やコミュニティに助けを求めることが、成長への近道になります。",
    },
    {
      name: "恋人",
      meaning:
        "恋人は、単なる恋愛だけでなく、人生における大切な選択そのものを象徴します。自分の本当の気持ちや価値観に正直になり、心から納得できる道を選ぶことが求められています。",
    },
    {
      name: "戦車",
      meaning:
        "戦車は、相反する力を統率し、目標に向かって突き進むエネルギーを表します。障害があっても、明確な意志と集中力があれば前進できます。今は勢いに乗るべき時かもしれません。",
    },
    {
      name: "力",
      meaning:
        "力のカードは、暴力的な強さではなく、優しさと忍耐から生まれる本当の強さを示します。困難な状況でも冷静さを保ち、思いやりを持って対応することで、周囲の信頼を得られるでしょう。",
    },
    {
      name: "隠者",
      meaning:
        "隠者は、外の世界から少し距離を置き、自分自身とじっくり向き合う時間の大切さを教えてくれます。孤独は寂しさではなく、自分の内なる声を聞くための貴重な機会です。",
    },
    {
      name: "運命の輪",
      meaning:
        "運命の輪は、人生には浮き沈みがあり、すべては巡り続けているということを教えてくれます。今の状況がどうであれ、変化は必ず訪れます。流れに逆らわず、柔軟に対応することが大切です。",
    },
    {
      name: "正義",
      meaning:
        "正義は、自分の行動には必ず結果が伴うということを思い出させてくれます。誠実でバランスの取れた判断をすることが、公正な結果につながります。今は感情ではなく事実に基づいて考えるべき時です。",
    },
    {
      name: "吊るされた男",
      meaning:
        "吊るされた男は、あえて立ち止まり、これまでとは違う角度から物事を見ることの大切さを示します。コントロールを手放すことで、思いがけない気づきや解放感が得られるかもしれません。",
    },
    {
      name: "死神",
      meaning:
        "死神は文字通りの死ではなく、一つの段階が終わり、新しいものが始まる大きな変化を象徴します。古いパターンを手放すことで、初めて新しい可能性に道を開くことができます。",
    },
    {
      name: "節制",
      meaning:
        "節制は、極端に走らず、ちょうど良いバランスを見つけることの大切さを教えてくれます。急がず、ゆっくりと物事を混ぜ合わせるように調整していくことで、調和のとれた結果が生まれます。",
    },
    {
      name: "悪魔",
      meaning:
        "悪魔は、自分を縛っている習慣や恐れ、依存関係に気づかせてくれます。実はその鎖は、自分自身が手放す力を持っていることが多いのです。何にとらわれているのかを見つめ直す時です。",
    },
    {
      name: "塔",
      meaning:
        "塔は衝撃的な出来事に見えますが、実は本当ではなかった土台が崩れ、真実が明らかになる瞬間でもあります。一時的には混乱しても、そこから本物の再構築が始まります。",
    },
    {
      name: "星",
      meaning:
        "星は、困難な時期を経た後に訪れる、静かな希望と癒しの象徴です。焦らずとも、あなたの願いはゆっくりと実を結んでいきます。自分自身とプロセスを信じてみてください。",
    },
    {
      name: "月",
      meaning:
        "月は、はっきりと見えないものへの不安や、無意識の中に潜む感情を映し出します。すべてが明確でなくても大丈夫です。曖昧さの中を慎重に進みながら、少しずつ真実に近づいていきましょう。",
    },
    {
      name: "太陽",
      meaning:
        "太陽は、タロットの中でも特に前向きなカードのひとつです。物事がはっきりと見え、素直な喜びや達成感を味わえる時期を示しています。自分の輝きを隠さずに表現して大丈夫です。",
    },
    {
      name: "審判",
      meaning:
        "審判は、これまでの経験を振り返り、そこから学びを得て次の段階へ進むことを促します。自分自身への正直な評価が、新しい役割や目的への目覚めにつながります。",
    },
    {
      name: "世界",
      meaning:
        "世界は、一つの大きなサイクルが完成したことを示すカードです。努力が実を結び、満足感と一体感を味わえる時期です。ここで得た経験は、次の新しいサイクルの土台にもなります",
    },
  ];
  const cardIds = [
    "the-fool",
    "the-magician",
    "the-high-priestess",
    "the-empress",
    "the-emperor",
    "the-hierophant",
    "the-lovers",
    "the-chariot",
    "strength",
    "the-hermit",
    "wheel-of-fortune",
    "justice",
    "the-hanged-man",
    "death",
    "temperance",
    "the-devil",
    "the-tower",
    "the-star",
    "the-moon",
    "the-sun",
    "judgement",
    "the-world",
  ];

  const birthdayValue = document.getElementById("birthday").value;

  if (birthdayValue === "") {
    alert("生年月日を入力してください。");
    return;
  }

  const parts = birthdayValue.split("-");
  const year = parseInt(parts[0]);
  const month = parseInt(parts[1]);
  const day = parseInt(parts[2]);

  const total = year + month + day;
  const cardIndex = total % cards.length;

  const chosenCard = cards[cardIndex];
  const cardId = cardIds[cardIndex];

  try {
    // Request the selected card from the API
    const response = await fetch(
      "https://tarostarot.com/api/tarot-card-data/cards/" + cardId,
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    // Convert JSON response into JavaScript data
    const data = await response.json();

    // Get the actual card information
    const apiCard = data.card;

    // Display the result
    resultBox.innerHTML =
      '<div class="card-box">' +
      "<h2>" +
      chosenCard.name +
      "</h2>" +
      '<img src="' +
      apiCard.image +
      '" alt="' +
      chosenCard.name +
      '" class="tarot-image">' +
      "<p>" +
      chosenCard.meaning +
      "</p>" +
      "</div>";
  } catch (error) {
    console.error("Tarot API Error:", error);

    resultBox.innerHTML =
      "<p>カードの画像を読み込めませんでした。もう一度お試しください。</p>";
  }
}


// 今日の日付を自動取得
function updateDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  const weekdays = [
    "日曜日",
    "月曜日",
    "火曜日",
    "水曜日",
    "木曜日",
    "金曜日",
    "土曜日"
  ];

  const weekday = weekdays[today.getDay()];

  document.getElementById("today").textContent =
    `${year}年${month}月${day}日 ${weekday}`;
}

// ページを開いたときに実行
updateDate();

// 部位ごとの筋トレメニュー
const workoutMenus = {
  "胸": ["ベンチプレス", "インクラインダンベルプレス", "チェストプレス","ケーブルクロスオーバー","ペクトラルフライ"],
　"三頭筋": ["ライイングエクステンション", "オーバーヘッドエクステンション", "プレスダウン"],
  "背中": ["ラットプルダウン", "チンニング","シーテッドロー", "デッドリフト"],
  "二頭筋": ["ダンベルプリチャーカール", "バーベルカール", "インクラインダンベルカール"],
  "肩": ["ショルダープレス", "サイドレイズ", "","ケーブルサイドレイズ"],
  "腹筋": ["アブローラー", "ケーブルクランチ", "ハンキングレッグレイズ"]
};

// 選んだ部位のメニューを表示
function showMenu(part) {
  const display = document.getElementById("menu-display");

  display.innerHTML = `
    <h2>${part}のトレーニングメニュー</h2>
    <ul>
      ${workoutMenus[part].map(item => `<li>${item}</li>`).join("")}
    </ul>
  `;
}
// トレーニング記録を追加する
// 保存されている記録を読み込む
let records = JSON.parse(localStorage.getItem("workoutRecords")) || [];

// 記録を画面に表示する
function displayRecords() {
  const recordList = document.getElementById("record-list");
  recordList.innerHTML = "";

  records.forEach(record => {
    const item = document.createElement("div");

    item.style.background = "#202b20";
    item.style.padding = "15px";
    item.style.borderRadius = "8px";
    item.style.border = "1px solid #40553b";
    item.style.marginBottom = "10px";

    item.innerHTML = `
      <strong>${record.exercise}</strong>
      <p>${record.weight}kg × ${record.reps}回 × ${record.sets}セット</p>
      <small>${record.date}</small>
    `;

    recordList.prepend(item);
  });
}

// 新しい記録を追加する
function addRecord() {
  const exercise = document.getElementById("exercise").value;
  const weight = document.getElementById("weight").value;
  const reps = document.getElementById("reps").value;
  const sets = document.getElementById("sets").value;

  if (!exercise || !weight || !reps || !sets) {
    alert("すべての項目を入力してください！");
    return;
  }

  const record = {
    exercise,
    weight,
    reps,
    sets,
    date: new Date().toLocaleDateString("ja-JP")
  };

  records.unshift(record);

  // ブラウザに記録を保存
  localStorage.setItem("workoutRecords", JSON.stringify(records));

  displayRecords();

  document.getElementById("exercise").value = "";
  document.getElementById("weight").value = "";
  document.getElementById("reps").value = "";
  document.getElementById("sets").value = "";
}

// ページを開いたときに保存済みの記録を表示
displayRecords();
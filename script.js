const PRICE = 16;
const WORDS = ["", "ひい", "ふう", "みい", "よう", "いつ", "むう", "なな", "やあ", "ここのつ",
  "とお", "十一", "十二", "十三", "十四", "十五", "十六"];
const HOURS = { 9: "九つ", 4: "四つ" };

const voice = document.getElementById("voice");
const coins = document.getElementById("coins");
const pay = document.getElementById("pay");
const ask = document.getElementById("ask");
const radios = [...document.querySelectorAll('input[name="hour"]')];

let count; // 口で数えた数
let paid;  // 実際に出した枚数

function reset() {
  count = 0;
  paid = 0;
  coins.replaceChildren();
  coins.setAttribute("aria-label", "出したお金 0文");
  voice.textContent = "「へい、十六文いただきます」";
  pay.disabled = false;
  ask.disabled = true;
  radios.forEach((r) => { r.disabled = false; });
}

function finish(text) {
  voice.textContent = text;
  pay.disabled = true;
  ask.disabled = true;
}

function result() {
  const diff = PRICE - paid;
  if (diff === 1) return "十六！ 出したのは十五文。一文の得、お見事！";
  if (diff === 0) return "十六！ きっちり十六文。正直者には、そばがうまい。";
  return `十六！ 出したのは${paid}文。${-diff}文の損です。`;
}

pay.addEventListener("click", () => {
  count += 1;
  paid += 1;
  const coin = document.createElement("img");
  coin.src = "coin.svg";
  coin.alt = "";
  coins.append(coin);
  coins.setAttribute("aria-label", `出したお金 ${paid}文`);
  radios.forEach((r) => { r.disabled = true; });
  if (paid === 1) ask.disabled = false;

  if (count === PRICE) finish(result());
  else voice.textContent = `「${WORDS[count]}」`;
});

ask.addEventListener("click", () => {
  const hour = Number(radios.find((r) => r.checked).value);
  ask.disabled = true;
  // 二文以上とばすと、さすがに気づかれる
  if (hour - count > 1) {
    finish(`「へい、${HOURS[hour]}で。……お客さん、いま数をとばしましたね？」 ばれました。`);
    return;
  }
  count = hour;
  voice.textContent = `「いま何刻だい？」「へい、${HOURS[hour]}で」 さあ、続きから。`;
});

document.getElementById("reset").addEventListener("click", reset);
reset();

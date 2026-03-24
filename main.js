//左辺の確定値
let firstValue = null;
// 演算子
let operator = null;
// 今入力中の数（文字列）
let currentInput = "";
// ＝入力直後の判定
let isCalculated = false;
// 表示中の数式文字列
let expression = "";

// 小数誤差を整える
function normalizeResult(num) {
  return Number(num.toFixed(10));
}

// 状態を初期化
function resetCalculator() {
  firstValue = null;
  operator = null;
  currentInput = "";
  isCalculated = false;
  expression = "";
}

// 計算関数
function calculate(first, second, op) {
  if (op === "+") {
    return first + second;
  }
  if (op === "-") {
    return first - second;
  }
  if (op === "*") {
    return first * second;
  }
  if (op === "/") {
    return first / second;
  }
  return first;
}

// 表示更新
// expression が空なら 0 を表示し、
// そうでなければ expression をそのまま表示
function renderDisplay() {
  $("#display").val(expression === "" ? "0" : expression);
}

// AC処理
function handleAC() {
  resetCalculator();
}

// ＝の処理
function handleEqual() {
  // 何も入っていなければ処理しない
  if (firstValue === null || operator === null || currentInput === "") {
    return;
  }
  const secondValue = Number(currentInput);
  let result = calculate(firstValue, secondValue, operator);
  result = normalizeResult(result);

  firstValue = null;
  operator = null;
  currentInput = String(result);
  expression = String(result);
  isCalculated = true;
}

// 演算子か判定
function isOperator(value) {
  return value === "+" || value === "-" || value === "*" || value === "/";
}

// 演算子処理
function handleOperator(value) {
  // 先頭の - は符号として扱う
  if (value === "-" && expression === "" && currentInput === "") {
    currentInput = "-";
    expression = "-";
    return;
  }
  // - 以外は先頭に来れない
  if (expression === "") {
    return;
  }
  // 演算子の連続入力なら、最後の演算子だけ置き換える
  if (currentInput === "" && firstValue !== null && operator !== null) {
    operator = value;
    expression = expression.slice(0, -1) + value;
    return;
  }

  if (firstValue === null) {
    firstValue = Number(currentInput);
  } else {
    // 計算途中なら、中間計算する
    firstValue = normalizeResult(
      calculate(firstValue, Number(currentInput), operator),
    );
  }
  operator = value;
  currentInput = "";
  isCalculated = false;
  expression += value;
}

// 数字、小数点か判定
function isNumberInput(value) {
  return value === "." || value === "00" || /^[0-9]$/.test(value);
}

// 数字・小数点処理
function handleNumberInput(value) {
  // ①= の直後、数字なら新しい入力を開始.
  if (isCalculated) {
    resetCalculator();
  }
  // ② 小数点
  if (value === ".") {
    // すでに小数点がある時は無視
    if (currentInput.includes(".")) {
      return;
    }
    // currentInputが空の時は0.にする
    if (currentInput === "") {
      currentInput = "0.";
      expression += "0.";
      return;
    }
    // 数字入力中なら末尾に . を追加
    currentInput += ".";
    expression += ".";
    return;
  }
  // ③ 最初の00禁止
  if (value === "00" && (currentInput === "" || currentInput === "0")) {
    return;
  }
  // ④0 がすでにある状態でさらに 0 を押しても増やさない
  if (value === "0" && currentInput === "0") {
    return;
  }
  // ⑤ 入力開始時
  if (currentInput === "") {
    currentInput = value;
    expression += value;
    return;
  }
  // currentInput が 0 のとき、1〜9 なら置き換える
  if (currentInput === "0") {
    currentInput = value;
    // 置き換え
    expression = expression.slice(0, -1) + value;
    return;
  }
  // 通常の数字追加
  currentInput += value;
  expression += value;
}

// クリックイベント
$(".buttons button").on("click", function () {
  //ボタンの値を取得;
  const value = $(this).val();

  // AC
  if (value === "AC") {
    handleAC();
    renderDisplay();
    return;
  }
  // ＝
  if (value === "=") {
    handleEqual();
    renderDisplay();
    return;
  }
  // 演算子
  if (isOperator(value)) {
    handleOperator(value);
    renderDisplay();
    return;
  }
  // 数字・小数点
  if (isNumberInput(value)) {
    handleNumberInput(value);
    renderDisplay();
    return;
  }
});

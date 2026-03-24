// 状態変数
let firstValue = null;
let operator = null;
let currentInput = "";
let isCalculated = false;
let expression = "";

// 小数誤差を整える
function normalizeResult(num) {
  return Number(num.toFixed(10));
}

// 計算関数
function calculate(first, second, op) {
  if (op === "+") return first + second;
  if (op === "-") return first - second;
  if (op === "*") return first * second;
  if (op === "/") return first / second;
  return second;
}

// 表示更新
function renderDisplay() {
  $("#display").val(expression === "" ? "0" : expression);
}

$(".buttons button").on("click", function () {
  const value = $(this).val();

  // AC
  if (value === "AC") {
    firstValue = null;
    operator = null;
    currentInput = "";
    isCalculated = false;
    expression = "";
    renderDisplay();
    return;
  }

  // =
  if (value === "=") {
    if (firstValue === null || operator === null || currentInput === "") {
      renderDisplay();
      return;
    }

    let result = calculate(firstValue, Number(currentInput), operator);
    result = normalizeResult(result);

    currentInput = String(result);
    expression = String(result);
    firstValue = null;
    operator = null;
    isCalculated = true;

    renderDisplay();
    return;
  }

  // 演算子
  if (value === "+" || value === "-" || value === "*" || value === "/") {
    // まだ数がないなら何もしない
    if (currentInput === "" && firstValue === null) {
      renderDisplay();
      return;
    }

    // 演算子だけ変更したいとき（例: 3+ のあとに - を押す）
    if (currentInput === "" && firstValue !== null && operator !== null) {
      operator = value;
      expression = expression.slice(0, -1) + value;
      renderDisplay();
      return;
    }

    // 初回演算子
    if (firstValue === null) {
      firstValue = Number(currentInput);
    } else {
      // すでに計算途中なら中間計算
      firstValue = normalizeResult(
        calculate(firstValue, Number(currentInput), operator),
      );
    }

    operator = value;
    currentInput = "";
    isCalculated = false;

    // 表示は「押した式をそのまま」維持
    if (isCalculated) {
      expression = String(firstValue) + value;
    } else if (/[+\-*/]$/.test(expression)) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }

    renderDisplay();
    return;
  }

  // 数字・小数点
  // = の直後なら新しい入力開始
  if (isCalculated) {
    if (value === ".") {
      currentInput = "0.";
      expression = "0.";
    } else if (value === "00") {
      currentInput = "";
      expression = "";
    } else {
      currentInput = value;
      expression = value;
    }
    isCalculated = false;
    renderDisplay();
    return;
  }

  // 小数点
  if (value === ".") {
    if (currentInput.includes(".")) {
      renderDisplay();
      return;
    }

    if (currentInput === "") {
      currentInput = "0.";
      if (expression === "" || /[+\-*/]$/.test(expression)) {
        expression += "0.";
      } else {
        expression = currentInput;
      }
    } else {
      currentInput += ".";
      expression += ".";
    }

    renderDisplay();
    return;
  }

  // 最初の 00 を禁止
  if (value === "00" && (currentInput === "" || currentInput === "0")) {
    renderDisplay();
    return;
  }

  // 数字入力
  if (currentInput === "" || currentInput === "0") {
    currentInput = value;

    if (expression === "" || /[+\-*/]$/.test(expression)) {
      expression += value;
    } else {
      expression = value;
    }
  } else {
    currentInput += value;
    expression += value;
  }

  renderDisplay();
});

// =============================================
// 콘솔 계산기
// =============================================

// 사칙연산 함수들
const calculator = {
    add:      (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide:   (a, b) => {
      if (b === 0) throw new Error("0으로 나눌 수 없습니다!");
      return a / b;
    },
  };
  
  // 계산 실행 함수
  function calculate(a, operator, b) {
    const operations = {
      "+": calculator.add,
      "-": calculator.subtract,
      "*": calculator.multiply,
      "/": calculator.divide,
    };
  
    if (!(operator in operations)) {
      throw new Error(`지원하지 않는 연산자입니다: "${operator}"`);
    }
    if (isNaN(a) || isNaN(b)) {
      throw new Error("숫자를 입력해주세요!");
    }
  
    const result = operations[operator](a, b);
    console.log(`${a} ${operator} ${b} = ${result}`);
    return result;
  }
  
  // =============================================
  // 사용
  // =============================================
  try {
    calculate(10, "+", 5);   // 10 + 5 = 15
    calculate(10, "-", 3);   // 10 - 3 = 7
    calculate(6,  "*", 7);   // 6 * 7 = 42
    calculate(20, "/", 4);   // 20 / 4 = 5
    calculate(9,  "/", 0);   // 0으로 나눌 수 없습니다!
  } catch (e) {
    console.error("오류:", e.message);
  }
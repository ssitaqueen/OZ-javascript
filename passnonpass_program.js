// 실습 2: 최종 합격 판정 프로그램합격 조건
// ●점수(score) 70 이상
// ●출석률(attendance) 80 이상
// ●과제 제출 여부(submitted) true 
// ●단, 점수 90 이상이면 출석률은 무시하고 합격


let score = 80;
let attendance = 75;
let submitted = true;

if (score >= 70 && attendance >= 80 && submitted === true) {
    console.log("합격");
} else {
    console.log("불합격");
}


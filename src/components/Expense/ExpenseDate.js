// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/components/Expense/ExpenseDate.js
import React from "react";
import styled from "./ExpenseDate.module.css"; // 이 컴포넌트 전용 CSS 모듈을 가져옵니다.

// ExpenseDate 컴포넌트 정의
// 부모 컴포넌트(ExpenseItem.js)로부터 props를 통해 'date'라는 이름의 Date 객체를 전달받습니다.
const ExpenseDate = (props) => {
  // 1. toLocaleString() 메서드를 사용하여 날짜를 지역화된 문자열로 변환합니다.
  // 이 방법은 'January', '1월' 등 언어 설정에 맞는 월 이름을 쉽게 얻을 수 있어 매우 유용합니다.

  // 'ko-KR' (한국어) 로캘을 기준으로 'long' 형식의 월(예: "1월", "2월")을 추출합니다.
  const month = props.date.toLocaleString("ko-KR", { month: "long" });
  // 'ko-KR' 로캘을 기준으로 '2-digit' 형식의 일(예: "01", "15")을 추출합니다.
  const day = props.date.toLocaleString("ko-KR", { day: "2-digit" });
  // getFullYear() 메서드를 사용하여 4자리 연도(예: 2023)를 추출합니다.
  const year = props.date.getFullYear();

  // 2. 추출한 연, 월, 일을 각각의 div에 담아 JSX로 반환합니다.
  // className에 CSS 모듈에서 가져온 스타일을 적용하여 디자인을 입힙니다.
  return (
    <div className={styled.expense_date}>
      <div className={styled.expense_date__year}>{year}년</div>
      <div className={styled.expense_date__month}>{month}</div>
      <div className={styled.expense_date__day}>{day}</div>
    </div>
  );
};

export default ExpenseDate;

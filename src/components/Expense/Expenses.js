// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/components/Expense/Expenses.js
import React from "react";
import styled from "./Expenses.module.css";
import Card from "../UI/Card"; // UI의 일관성을 위해 만들어진 래퍼(wrapper) 컴포넌트
import ExpenseItem from "./ExpenseItem"; // 개별 지출 항목을 표시하는 컴포넌트

// Expenses 컴포넌트 정의
// 부모 컴포넌트(App.js)로부터 props로 지출 항목 배열(items)과
// 항목 삭제 함수(deleteExpenseItem)를 전달받습니다.
const Expenses = (props) => {
  return (
    // React Fragment(<>)를 사용하여 불필요한 div 생성을 방지합니다.
    <>
      {/* Card 컴포넌트로 전체 목록을 감싸서 일관된 스타일(배경, 그림자 등)을 적용합니다. */}
      <Card className={styled.expenses}>
        {/*
          props로 받은 items 배열을 map() 함수를 사용해 순회합니다.
          배열의 각 'item' 객체에 대해 <ExpenseItem /> 컴포넌트를 하나씩 생성하여 반환합니다.
          이것이 React에서 동적인 목록을 렌더링하는 표준적인 방법입니다.
        */}
        {props.items.map((item) => (
          <ExpenseItem
            // 1. key={item.id}: React가 목록의 각 항목을 효율적으로 식별하고 업데이트하기 위해 사용하는 필수 속성입니다.
            // key는 각 항목마다 고유한 값이어야 합니다.
            key={item.id}
            // 2. 아래는 ExpenseItem 컴포넌트에 전달하는 props입니다.
            // item 객체의 각 속성을 ExpenseItem의 props로 넘겨줍니다.
            id={item.id}
            title={item.title}
            amount={item.amount}
            date={item.date}
            radio={item.radio}
            memo={item.memo}
            content={item.content}
            // 3. 부모(App.js)로부터 받은 삭제 함수를 그대로 자식(ExpenseItem)에게 전달합니다. (Prop Drilling)
            deleteExpenseItem={props.deleteExpenseItem}
          />
        ))}
      </Card>
    </>
  );
};

export default Expenses;

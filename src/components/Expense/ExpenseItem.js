// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/components/Expense/ExpenseItem.js
import React from "react";
import styled from "./ExpenseItem.module.css"; // 이 컴포넌트 전용 CSS 모듈을 가져옵니다.
import Card from "../UI/Card"; // 재사용 가능한 UI 래퍼(wrapper) 컴포넌트입니다.
import ExpenseDate from "./ExpenseDate"; // 날짜를 특정 형식으로 표시하는 컴포넌트입니다.

// ExpenseItem 컴포넌트 정의
// 부모 컴포넌트(Expenses.js)로부터 props를 통해 개별 지출 항목의 데이터(id, title, amount 등)와
// 삭제 함수(deleteExpenseItem)를 전달받습니다.
const ExpenseItem = (props) => {
  // 1. 삭제 버튼을 클릭했을 때 실행될 핸들러 함수입니다.
  // 부모로부터 받은 deleteExpenseItem 함수에 이 항목의 고유 id를 인자로 전달하여 호출합니다.
  // 이렇게 하면 상태가 있는 최상위 컴포넌트(App.js)에서 실제 데이터 삭제가 이루어집니다.
  const handleDelete = () => {
    props.deleteExpenseItem(props.id);
  };

  return (
    // 🚨 개선점: 이 <div>는 불필요합니다. Card 컴포넌트가 이미 최상위 컨테이너 역할을 할 수 있습니다.
    // React Fragment(<>)를 사용하거나 Card를 바로 반환하는 것이 더 좋습니다.
    <div>
      {/* Card 컴포넌트로 전체를 감싸 일관된 UI(그림자, 둥근 모서리 등)를 적용합니다. */}
      <Card className={styled.expense_item}>
        {/* 지출 항목의 상세 내용을 담는 컨테이너입니다. */}
        <div className={styled.expense_item__description}>
          {/* 각 props 값을 화면에 표시합니다. */}
          <div>이름 : {props.title}</div>
          <div className={styled.expense_item__price}>
            {/* 🚨 개선점: 숫자를 그냥 표시하는 것보다, toLocaleString()을 사용해 1,000 단위 콤마를 추가하면 가독성이 향상됩니다. */}
            가격 : {props.amount}₩
          </div>
          <div className={styled.expense_item__content}>
            유형 : {props.content}
          </div>
          <div
            className={styled.expense_item__date}
            style={{ display: "flex" }} // 인라인 스타일보다는 CSS 파일에서 관리하는 것이 좋습니다.
          >
            구입 날짜 : <ExpenseDate date={props.date} />
          </div>
          {/* 2. 조건부 렌더링: props.memo 값이 존재할 때(true일 때)만 메모 div를 렌더링합니다. */}
          {props.memo && (
            <div className={styled.expense_item__memo}>메모 : {props.memo}</div>
          )}
          <div className={styled.expense_item__radio}>
            재구매 의사 : {props.radio}
          </div>
          {/* 3. 삭제 버튼: 클릭 시 위에서 정의한 handleDelete 함수가 실행됩니다. */}
          <button onClick={handleDelete}>삭제하기</button>
        </div>
      </Card>
    </div>
  );
};

export default ExpenseItem;

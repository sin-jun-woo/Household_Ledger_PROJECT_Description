// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/App.js
import React, { useState } from "react";
import Expenses from "./components/Expense/Expenses";
import PaymentForm from "./components/Payment/PaymentForm";
import Filter from "./components/Filter/Filter";

// App 컴포넌트는 애플리케이션의 루트(root) 컴포넌트입니다.
function App() {
  // 1. 'expenses' 상태: 모든 지출 항목을 배열로 저장합니다.
  // setExpenses 함수를 통해 이 상태를 업데이트할 수 있습니다.
  const [expenses, setExpenses] = useState([]);

  // 2. 'filteredExpenses' 상태: 필터링된 지출 항목을 배열로 저장합니다.
  // 🚨 개선점: 전체 목록과 필터링된 목록을 별도의 state로 관리하면
  // 데이터 동기화 문제가 발생할 수 있습니다. (아래 개선 제안에서 자세히 설명)
  const [filteredExpenses, setFilteredExpenses] = useState([]);

  // 3. 'PaymentForm' 컴포넌트에서 새로운 지출 내역을 받아 'expenses' 상태에 추가하는 함수입니다.
  const getPaymentFormData = (data) => {
    // 기존 expenses 배열 앞에 새로운 지출 항목 객체를 추가하여 새로운 배열을 만듭니다.
    setExpenses([
      {
        id: Math.random().toString(), // 🚨 고유 ID로 Math.random()은 부적합할 수 있습니다.
        title: data.name,
        amount: data.price,
        date: new Date(data.today),
        radio: data.radio,
        memo: data.memo,
        content: data.content,
      },
      ...expenses, // 기존 항목들을 뒤에 이어붙입니다.
    ]);
  };

  // 4. 특정 지출 항목을 삭제하는 함수입니다.
  // 'Expenses' 컴포넌트로 전달되어 각 항목의 삭제 버튼 클릭 시 호출됩니다.
  const deleteExpenseItem = (id) => {
    // 🚨 문제점: 'expenses' 목록에서만 항목을 삭제하고, 화면에 보이는 'filteredExpenses'는 변경하지 않아
    // 삭제 후에도 화면에 항목이 그대로 남아있는 버그가 발생합니다.
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  // 5. 'Filter' 컴포넌트에서 필터링된 결과를 받아 'filteredExpenses' 상태를 업데이트하는 함수입니다.
  const handleFilterChange = (filteredData) => {
    setFilteredExpenses(filteredData);
  };

  // 6. 화면에 렌더링될 JSX를 반환합니다.
  return (
    <>
      {/* 자식 컴포넌트에 필요한 데이터(state)와 함수(handler)를 props로 전달합니다. */}

      {/* 지출 내역을 입력받는 폼 */}
      <PaymentForm getPaymentFormData={getPaymentFormData} />

      {/* 지출 내역을 필터링하는 컴포넌트 */}
      <Filter data={expenses} onChange={handleFilterChange} />

      {/* 필터링된 지출 내역을 화면에 보여주는 리스트 */}
      <Expenses
        items={filteredExpenses}
        deleteExpenseItem={deleteExpenseItem}
      />
    </>
  );
}

export default App;

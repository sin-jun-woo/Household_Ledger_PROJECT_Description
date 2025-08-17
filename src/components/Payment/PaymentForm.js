// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/components/Payment/PaymentForm.js
import React, { useState } from "react";
import styled from "./PaymentForm.module.css";

// PaymentForm 컴포넌트입니다. 부모 컴포넌트(App.js)로부터 getPaymentFormData 함수를 props로 받습니다.
const PaymentForm = ({ getPaymentFormData }) => {
  // 1. useState를 사용하여 폼의 모든 입력 값을 하나의 객체로 관리합니다.
  // 이렇게 하면 여러 개의 state를 만드는 대신, 관련된 데이터를 하나로 묶어 관리하기 용이합니다.
  const [objectState, setObjectState] = useState({
    name: "",
    price: 0,
    content: "",
    today: new Date(), // 날짜의 초기값으로 현재 날짜를 설정합니다.
    memo: "",
    radio: "",
  });

  // 2. '메모' 입력창 활성화를 위한 체크박스의 상태를 별도로 관리합니다.
  const [checked, setChecked] = useState(false);

  // 3. 각 입력 필드의 값이 변경될 때 호출되는 핸들러 함수들입니다.
  // event.target.value를 통해 입력된 값을 가져와 objectState의 해당 속성을 업데이트합니다.
  // ...(prevState) 구문은 기존 상태 객체를 복사하여 불변성을 유지하면서 특정 값만 변경하는 패턴입니다.

  const inputName = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      name: event.target.value,
    }));
  };

  const inputPrice = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      // 🚨 개선점: event.target.value는 항상 문자열(string)입니다.
      // 숫자 타입으로 저장하려면 Number(event.target.value) 또는 +event.target.value로 변환하는 것이 좋습니다.
      price: event.target.value,
    }));
  };

  const inputContent = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      content: event.target.value,
    }));
  };

  const inputToday = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      today: event.target.value,
    }));
  };

  // '메모' 체크박스를 클릭했을 때 호출되는 함수입니다.
  const checkboxMemo = (event) => {
    const next = event.target.checked; // 체크박스의 현재 체크 상태
    setChecked(next); // 체크 상태를 업데이트합니다.
    if (!next) {
      // 만약 체크가 해제되면, 메모 내용을 비웁니다.
      setObjectState((prevState) => ({ ...prevState, memo: "" }));
    }
  };

  // '메모' 텍스트 입력창의 값이 변경될 때 호출됩니다.
  const inputMemo = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      memo: event.target.value,
    }));
  };

  // '재구매 의사' 라디오 버튼을 선택했을 때 호출됩니다.
  const inputRadio = (event) => {
    setObjectState((prevState) => ({
      ...prevState,
      radio: event.target.value,
    }));
  };

  // 4. 폼 제출('추가' 버튼 클릭) 시 실행되는 함수입니다.
  const buttonSubmit = (event) => {
    // 폼 제출 시 페이지가 새로고침되는 기본 동작을 막습니다.
    event.preventDefault();

    // 🚨 로직 확인: 메모 체크박스가 해제된 상태로 제출하면 메모가 남아있을 수 있습니다.
    // 아래와 같이 체크 여부에 따라 payload를 다시 한번 확인해주는 것이 안전합니다.
    const payload = checked ? objectState : { ...objectState, memo: "" };

    // 부모 컴포넌트로부터 받은 getPaymentFormData 함수에 완성된 폼 데이터(payload)를 전달합니다.
    getPaymentFormData(payload);

    // 5. 폼 제출 후, 모든 입력 필드를 초기 상태로 리셋합니다.
    setObjectState({
      name: "",
      price: 0,
      content: "",
      today: new Date(),
      memo: "",
      radio: "",
    });
    // 메모 체크박스도 초기화합니다.
    setChecked(false);
  };

  // 6. 화면에 렌더링될 JSX입니다.
  return (
    <>
      <div className={styled.newPayment}>
        <form onSubmit={buttonSubmit}>
          <div className={styled.newPaymentControls}>
            {/* 각 입력 필드는 value와 onChange를 통해 state와 연결되어 있습니다. (제어 컴포넌트) */}
            <div className={styled.newPaymentControl}>
              <label>이름</label>
              <input
                type="text"
                onChange={inputName}
                value={objectState.name}
              />
            </div>
            <div className={styled.newPaymentControl}>
              <label>가격</label>
              <input
                type="number"
                onChange={inputPrice}
                value={objectState.price}
              />
            </div>
            <div className={styled.newPaymentControl}>
              <label>유형</label>
              <select onChange={inputContent} value={objectState.content}>
                <option value="">선택하세요</option>
                <option value="생활비">생활비</option>
                <option value="주유비">주유비</option>
                <option value="음식">음식</option>
                <option value="기타">기타</option>
              </select>
            </div>
            <div className={styled.newPaymentControl}>
              <label>구입 날짜</label>
              <input
                type="date"
                min="1901-01-01"
                max="2099-12-31"
                onChange={inputToday}
                // 🚨 문제점: objectState.today는 Date 객체인데, <input type="date">의 value는 'YYYY-MM-DD' 형식의 문자열이어야 합니다.
                // 이로 인해 콘솔에 경고가 발생할 수 있습니다.
                value={objectState.today}
              />
            </div>
            <div className={styled.newPaymentControl}>
              <label>메모</label>
              <input
                type="checkbox"
                checked={checked}
                onChange={checkboxMemo}
              />
              <input
                type="text"
                onChange={inputMemo}
                value={objectState.memo}
                placeholder="체크하면 입력 가능"
                // 'checked' state에 따라 메모 입력창의 활성화/비활성화 여부를 결정합니다.
                disabled={!checked}
              />
            </div>
            <div className={styled.newPaymentControl}>
              <label>재구매 의사</label>
              <label>
                <input
                  type="radio"
                  onChange={inputRadio}
                  value="한다"
                  // objectState.radio 값이 '한다'일 때 이 라디오 버튼이 선택됩니다.
                  checked={objectState.radio === "한다"}
                />
                한다
              </label>
              <label>
                <input
                  type="radio"
                  onChange={inputRadio}
                  value="안한다"
                  checked={objectState.radio === "안한다"}
                />
                안한다
              </label>
            </div>
          </div>
          <div className={styled.submitButton}>
            <button type="submit">추가</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default PaymentForm;

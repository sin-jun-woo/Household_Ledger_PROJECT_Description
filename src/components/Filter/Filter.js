// /Users/shin-junwoo/슈퍼코딩/코드 설명/Household_Ledger_PROJECT_Description/src/components/Filter/Filter.js
import React, { useEffect, useState } from "react";

// Filter 컴포넌트 정의
// props로 전체 데이터 리스트(data)와 필터링된 결과를 부모에게 전달할 함수(onChange)를 받습니다.
// data = []는 data prop이 전달되지 않았을 경우를 대비한 기본값 설정입니다.
const Filter = ({ data = [], onChange }) => {
  // 1. 정렬 방향을 표시하기 위한 간단한 화살표 아이콘 컴포넌트입니다.
  const GoArrowDown = () => <span>▼</span>;
  const GoArrowUp = () => <span>▲</span>;

  // 2. 필터링과 정렬에 필요한 상태(state)들을 useState로 관리합니다.
  const [type, setType] = useState("ALL"); // 유형 필터 상태 (기본값: 'ALL')
  const [from, setFrom] = useState(""); // 시작 날짜 필터 상태
  const [to, setTo] = useState(""); // 종료 날짜 필터 상태

  const [sortKey, setSortKey] = useState("date"); // 정렬 기준 상태 (기본값: 'date')
  const [sortOrder, setSortOrder] = useState("desc"); // 정렬 순서 상태 (기본값: 'desc' - 내림차순)

  // 유형 필터 <select> 태그에 들어갈 옵션 목록입니다.
  const typeOptions = ["ALL", "생활비", "주유비", "음식", "기타"];

  // 3. 정렬 버튼을 클릭했을 때 호출되는 함수입니다.
  const toggleSort = (key) => {
    // 현재 정렬 기준(sortKey)과 다른 버튼(key)을 눌렀을 경우,
    if (sortKey !== key) {
      setSortKey(key); // 정렬 기준을 새로운 key로 변경하고,
      setSortOrder("desc"); // 정렬 순서는 항상 내림차순으로 초기화합니다.
      return; // 함수를 종료합니다.
    }
    // 같은 버튼을 다시 눌렀을 경우, 정렬 순서(asc/desc)만 토글합니다.
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  // 4. useEffect: 필터링/정렬 상태나 원본 데이터가 변경될 때마다 실행되는 핵심 로직입니다.
  // 의존성 배열([data, type, ...])에 포함된 값이 변경될 때마다 이 함수가 다시 실행됩니다.
  useEffect(() => {
    // 원본 데이터(data)를 직접 수정하지 않기 위해 복사본을 만듭니다. (불변성 유지)
    let out = [...data];

    // 유형(type) 필터링: 'ALL'이 아니면 해당 유형의 항목만 남깁니다.
    if (type !== "ALL") {
      out = out.filter((item) => item.content === type);
    }

    // 시작 날짜(from) 필터링: from 값이 있으면, 해당 날짜 이후의 항목만 남깁니다.
    if (from) {
      const fromDate = new Date(from);
      out = out.filter((item) => new Date(item.date) >= fromDate);
    }
    // 종료 날짜(to) 필터링: to 값이 있으면, 해당 날짜 이전의 항목만 남깁니다.
    if (to) {
      const toDate = new Date(to);
      // 사용자가 2023-01-05를 선택하면, 그날 자정(00:00)까지로 인식됩니다.
      // 그날 전체(23:59:59)를 포함시키기 위해 시간을 마지막으로 설정합니다.
      toDate.setHours(23, 59, 59, 999);
      out = out.filter((item) => new Date(item.date) <= toDate);
    }

    // 5. 정렬(sort) 로직
    out.sort((a, b) => {
      // 정렬 기준이 'price'(가격)일 경우
      if (sortKey === "price") {
        // amount 값이 문자열일 수 있으므로 Number()로 변환하여 비교합니다.
        const pa = Number(a.amount) || 0;
        const pb = Number(b.amount) || 0;
        // sortOrder에 따라 오름차순(asc) 또는 내림차순(desc)으로 정렬합니다.
        return sortOrder === "asc" ? pa - pb : pb - pa;
      } else {
        // 정렬 기준이 'date'(날짜)일 경우
        // 날짜를 밀리초(ms) 단위의 숫자로 변환하여 비교하는 것이 정확합니다.
        const da = new Date(a.date).getTime();
        const db = new Date(b.date).getTime();
        return sortOrder === "asc" ? da - db : db - da;
      }
    });

    // 6. 최종적으로 필터링 및 정렬된 결과(out)를 부모 컴포넌트의 onChange 함수를 통해 전달합니다.
    // onChange?.(out)은 onChange 함수가 있을 경우에만 실행하는 안전한 호출 방식입니다.
    onChange?.(out);
  }, [data, type, from, to, sortKey, sortOrder, onChange]); // 의존성 배열

  // 7. 화면에 렌더링될 JSX입니다.
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        marginLeft: "12rem",
      }}
    >
      {/* 유형 필터 */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 14, opacity: 0.8 }}>유형필터</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          {typeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt === "ALL" ? "전체" : opt}
            </option>
          ))}
        </select>
      </div>

      {/* 현재 정렬 기준 표시 */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <label style={{ fontSize: 14, opacity: 0.8 }}>정렬기준</label>
        <div style={{ fontSize: 14, opacity: 0.8, padding: "5px 0" }}>
          {sortKey === "price" ? "가격" : "날짜"}{" "}
          {sortOrder === "asc"
            ? sortKey === "price"
              ? "(낮은→높은)"
              : "(오래된→최신)"
            : sortKey === "price"
            ? "(높은→낮은)"
            : "(최신→오래된)"}
        </div>
      </div>

      {/* 정렬 버튼 */}
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
        <button type="button" onClick={() => toggleSort("price")}>
          가격{" "}
          {sortKey === "price" ? (
            sortOrder === "asc" ? (
              <GoArrowUp />
            ) : (
              <GoArrowDown />
            )
          ) : null}
        </button>
        <button type="button" onClick={() => toggleSort("date")}>
          날짜{" "}
          {sortKey === "date" ? (
            sortOrder === "asc" ? (
              <GoArrowUp />
            ) : (
              <GoArrowDown />
            )
          ) : null}
        </button>
      </div>

      {/* 기간 필터 (시작일, 종료일) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 14, opacity: 0.8 }}>시작기간</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <label style={{ fontSize: 14, opacity: 0.8 }}>끝기간</label>
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      </div>
    </div>
  );
};

export default Filter;

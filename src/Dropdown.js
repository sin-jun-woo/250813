// /Users/shin-junwoo/슈퍼코딩/코드 설명/250813/my-app/src/Dropdown.js

// React와 상태 관리를 위한 useState 훅을 가져옵니다.
import React, { useState } from "react";

// Dropdown 컴포넌트를 정의합니다. 부모 컴포넌트(App.js)로부터 'options'를 props로 받습니다.
const Dropdown = ({ options }) => {
  // 드롭다운 메뉴가 열려있는지 여부를 저장하는 상태입니다. 기본값은 false (닫힘) 입니다.
  const [isOpen, setIsOpen] = useState(false);
  // 사용자가 선택한 옵션을 저장하는 상태입니다. 기본값은 null (선택 안 함) 입니다.
  const [selectedOption, setSelectedOption] = useState(null);
  // 개발 중 선택된 옵션을 확인하기 위한 콘솔 로그입니다. 프로덕션에서는 제거하는 것이 좋습니다.
  console.log("selectedOption", selectedOption);

  // 드롭다운의 헤더 부분(선택된 값 표시 영역)을 클릭했을 때 호출되는 함수입니다.
  const handleClick = () => {
    // setIsOpen을 호출하여 isOpen 상태를 현재와 반대로 변경합니다 (true -> false, false -> true).
    // (prevState) => !prevState 구문은 상태 업데이트의 안정성을 보장합니다.
    setIsOpen((prevState) => !prevState);
  };

  // 드롭다운 메뉴의 특정 옵션을 클릭했을 때 호출되는 함수입니다.
  // 클릭된 'option' 객체를 인자로 받습니다.
  const handleSelect = (option) => {
    // 선택된 옵션으로 상태를 업데이트합니다.
    setSelectedOption(option);
    // 옵션을 선택했으므로 드롭다운 메뉴를 닫습니다.
    setIsOpen(false);
  };

  // props로 받은 'options' 배열을 순회하며 화면에 표시할 JSX 요소들의 배열을 생성합니다.
  const renderedOptions = options.map((option) => {
    return (
      // 각 옵션은 div 태그로 렌더링됩니다.
      // React가 리스트를 효율적으로 업데이트하기 위해 고유한 'key' prop이 필요합니다. option.value를 키로 사용합니다.
      // div를 클릭하면 handleSelect 함수가 해당 option과 함께 호출됩니다.
      <div key={option.value} onClick={() => handleSelect(option)}>
        {/* 화면에는 각 옵션의 label이 표시됩니다. */}
        {option.label}
      </div>
    );
  });

  // 컴포넌트가 최종적으로 렌더링할 JSX를 반환합니다.
  return (
    // React Fragment(<>)를 사용하여 불필요한 div 래퍼(wrapper) 없이 여러 요소를 그룹화합니다.
    <>
      {/* 이 div는 항상 표시되는 드롭다운의 헤더 부분입니다. */}
      {/* 클릭하면 handleClick 함수가 실행되어 메뉴를 열거나 닫습니다. */}
      <div onClick={handleClick}>
        {/* 삼항 연산자: selectedOption이 null이면 "선택하기"를, 아니면 선택된 옵션의 label을 표시합니다. */}
        {!selectedOption ? "선택하기" : selectedOption.label}
      </div>
      {/* 조건부 렌더링: isOpen 상태가 true일 때만 renderedOptions(옵션 목록)를 화면에 표시합니다. */}
      {isOpen && <>{renderedOptions}</>}
    </>
  );
};

// 다른 파일에서 이 Dropdown 컴포넌트를 가져와 사용할 수 있도록 내보냅니다.
export default Dropdown;

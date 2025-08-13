// /Users/shin-junwoo/슈퍼코딩/코드 설명/250813/my-app/src/App.js

// App 컴포넌트의 스타일을 정의한 CSS 파일을 가져옵니다.
import "./App.css";
// React 라이브러리를 가져옵니다. JSX를 사용하기 위해 필수적입니다.
import React from "react";
// 별도의 파일로 분리된 Dropdown 컴포넌트를 가져옵니다.
import Dropdown from "./Dropdown";

// App 컴포넌트는 애플리케이션의 메인 화면을 구성합니다.
function App() {
  // Dropdown 컴포넌트에 전달할 선택지(options) 데이터를 배열로 정의합니다.
  // 각 옵션은 화면에 표시될 'label'과 내부적으로 사용될 'value'를 가집니다.
  const options = [
    { label: "빨강", value: "red" },
    { label: "녹색", value: "green" },
    { label: "파랑", value: "blue" },
  ];

  // 이 컴포넌트가 화면에 렌더링할 JSX를 반환합니다.
  return (
    <div>
      {/* 여기부터 이벤트 캡쳐링 -> 이벤트 타겟팅 -> 이벤트 버블링 흐름 확인하는 코드 */}
      {/* section 태그를 클릭하면 콘솔에 "section Click"이 출력됩니다. */}
      <section onClick={() => console.log("section Click")}>
        {/* div 태그를 클릭하면 이벤트 핸들러가 실행됩니다. */}
        <div
          onClick={(event) => {
            // event.stopPropagation()은 이벤트가 상위 요소로 전파(버블링)되는 것을 막습니다.
            // 따라서 이 div를 클릭하면 section의 onClick은 실행되지 않습니다.
            event.stopPropagation();
            console.log("div Click");
          }}
        >
          {/* button을 클릭하면 가장 먼저 "button Click"이 콘솔에 출력됩니다.
              그 후 이벤트는 부모인 div로 전파(버블링)됩니다. */}
          <button onClick={() => console.log("button Click")}>클릭</button>
        </div>
      </section>
      {/* 여기까지 이벤트 캡쳐링 -> 이벤트 타겟팅 -> 이벤트 버블링 흐름 확인하는 코드 */}

      {/* Dropdown 컴포넌트 렌더링 */}
      {/* Dropdown 컴포넌트의 상태(state)와 이벤트 핸들러(event handler)는 Dropdown.js 내부에 캡슐화되어 있습니다. */}
      {/* 'options' prop으로 위에서 정의한 options 배열을 전달합니다. */}
      <Dropdown options={options} />
    </div>
  );
}

// 다른 파일에서 App 컴포넌트를 사용할 수 있도록 내보냅니다.
export default App;

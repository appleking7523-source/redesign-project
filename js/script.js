window.addEventListener("load", function () {
  // 1. 요소 찾기 (순서대로 확실하게 잡기)
  const items = document.querySelectorAll(".input-item");
  const startBtn = items[0]; // 출발지
  const endBtn = items[1]; // 도착지
  const dateBtn = items[2]; // 가는날

  // 반전 버튼 (HTML에 있는 클래스명에 맞춰 수정하세요. 보통 .btn-swap 또는 .swap 등)
  const swapBtn =
    document.querySelector(".btn-swap") || document.querySelector(".swap");

  const cities = ["서울", "부산", "대구", "강릉", "전주", "광주"];

  // -----------------------
  // [기능 1] 드롭다운 생성 (출발지, 도착지)
  // -----------------------
  function makeMenu(target, list) {
    if (!target) return;

    let ul = target.querySelector(".dropdown");
    if (!ul) {
      ul = document.createElement("ul");
      ul.className = "dropdown";
      ul.style.cssText =
        "display:none; position:absolute; top:100%; left:0; width:100%; background:#fff; border:1px solid #ddd; z-index:9999; list-style:none; padding:0; margin:0; box-shadow:0 5px 15px rgba(0,0,0,0.2); border-radius:8px;";
      target.appendChild(ul);
    }

    ul.innerHTML = ""; // 초기화
    list.forEach((city) => {
      const li = document.createElement("li");
      li.textContent = city;
      li.style.cssText =
        "padding:12px; cursor:pointer; border-bottom:1px solid #eee; color:#333;";
      li.onclick = function (e) {
        e.stopPropagation();
        const label = target.querySelector(".label");
        if (label) label.textContent = city;
        ul.style.display = "none";
      };
      ul.appendChild(li);
    });

    target.style.position = "relative";
    target.onclick = function (e) {
      e.stopPropagation();
      const isVisible = ul.style.display === "block";
      document
        .querySelectorAll(".dropdown")
        .forEach((d) => (d.style.display = "none"));
      ul.style.display = isVisible ? "none" : "block";
    };
  }

  // -----------------------
  // [기능 2] 출발지/도착지 반전 (⇄)
  // -----------------------
  if (swapBtn && startBtn && endBtn) {
    swapBtn.onclick = function (e) {
      e.stopPropagation();
      const startLabel = startBtn.querySelector(".label");
      const endLabel = endBtn.querySelector(".label");
      if (startLabel && endLabel) {
        const temp = startLabel.textContent;
        startLabel.textContent = endLabel.textContent;
        endLabel.textContent = temp;
      }
    };
  }

  // -----------------------
  // [기능 3] 날짜 선택
  // -----------------------
  if (dateBtn) {
    dateBtn.onclick = function (e) {
      e.stopPropagation();
      let input = this.querySelector('input[type="date"]');
      if (!input) {
        input = document.createElement("input");
        input.type = "date";
        input.style.cssText =
          "position:absolute; top:0; left:0; width:100%; height:100%; opacity:0; cursor:pointer; z-index:10;";
        this.appendChild(input);

        input.onchange = function () {
          const label = dateBtn.querySelector(".label");
          if (label) label.textContent = this.value;
        };
      }
      if (input.showPicker) input.showPicker();
      else input.click();
    };
  }

  // 실행
  makeMenu(startBtn, cities);
  makeMenu(endBtn, cities);

  // 화면 클릭 시 닫기
  document.addEventListener("click", () => {
    document
      .querySelectorAll(".dropdown")
      .forEach((d) => (d.style.display = "none"));
  });
});

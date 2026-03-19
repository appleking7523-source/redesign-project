document.addEventListener("DOMContentLoaded", () => {
  // -----------------------
  // 변수
  // -----------------------
  const startItem = document.querySelector(
    ".booking-row.top .input-item:nth-child(1)",
  );
  const endItem = document.querySelector(
    ".booking-row.top .input-item:nth-child(3)",
  );
  const dateItem = document.querySelector(".input-item.date");
  const passengerItem = document.querySelector(
    ".booking-row.bottom .input-item",
  );
  const submitBtn = document.querySelector(".btn-main-submit");
  const tripButtons = document.querySelectorAll(".trip-type button");
  const cities = ["서울", "부산", "대구", "강릉", "전주"];

  // -----------------------
  // 드롭다운 생성 함수
  // -----------------------
  function createDropdown(item, options) {
    const dropdown = document.createElement("ul");
    dropdown.classList.add("dropdown");
    dropdown.style.position = "absolute";
    dropdown.style.top = "100%";
    dropdown.style.left = "0";
    dropdown.style.width = "100%";
    dropdown.style.background = "#fff";
    dropdown.style.border = "1px solid #ccc";
    dropdown.style.boxShadow = "0 2px 5px rgba(0,0,0,0.15)";
    dropdown.style.zIndex = "100";
    dropdown.style.display = "none";
    dropdown.style.maxHeight = "200px";
    dropdown.style.overflowY = "auto";

    options.forEach((city) => {
      const li = document.createElement("li");
      li.textContent = city;
      li.style.padding = "5px 10px";
      li.style.cursor = "pointer";
      li.addEventListener("click", (e) => {
        item.querySelector(".label").textContent = city;
        dropdown.style.display = "none";
        e.stopPropagation();
      });
      li.addEventListener("mouseenter", () => (li.style.background = "#eee"));
      li.addEventListener("mouseleave", () => (li.style.background = "#fff"));
      dropdown.appendChild(li);
    });

    item.style.position = "relative"; // 드롭다운 위치 기준
    item.appendChild(dropdown);

    item.addEventListener("click", (e) => {
      e.stopPropagation();
      // 다른 드롭다운 닫기
      document.querySelectorAll(".dropdown").forEach((d) => {
        if (d !== dropdown) d.style.display = "none";
      });
      dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
    });
  }

  createDropdown(startItem, cities);
  createDropdown(endItem, cities);

  // -----------------------
  // 날짜 선택
  // -----------------------
  dateItem.style.position = "relative";
  dateItem.addEventListener("click", (e) => {
    e.stopPropagation();
    let dateInput = dateItem.querySelector("input");
    if (!dateInput) {
      dateInput = document.createElement("input");
      dateInput.type = "date";
      dateInput.style.position = "absolute";
      dateInput.style.top = "100%";
      dateInput.style.left = "0";
      dateInput.style.zIndex = "100";
      dateItem.appendChild(dateInput);

      dateInput.addEventListener("change", () => {
        dateItem.querySelector(".label").textContent = dateInput.value;
        dateInput.remove();
      });
    }
    dateInput.click();
  });

  // -----------------------
  // 외부 클릭 시 드롭다운 닫기
  // -----------------------
  document.addEventListener("click", () => {
    document
      .querySelectorAll(".dropdown")
      .forEach((d) => (d.style.display = "none"));
  });

  // -----------------------
  // 왕복/편도 버튼
  // -----------------------
  tripButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tripButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // -----------------------
  // 인원 선택 (prompt)
  // -----------------------
  passengerItem.addEventListener("click", () => {
    let num = prompt("성인 인원 입력", "1");
    if (num) passengerItem.querySelector(".label").textContent = `성인 ${num}`;
  });

  // -----------------------
  // 예매 버튼 클릭
  // -----------------------
  submitBtn.addEventListener("click", () => {
    const start = startItem.querySelector(".label").textContent;
    const end = endItem.querySelector(".label").textContent;
    const date = dateItem.querySelector(".label").textContent;
    const tripType =
      document.querySelector(".trip-type button.active")?.textContent || "편도";
    const passenger = passengerItem.querySelector(".label").textContent;
    const promo = document.querySelector(".promo-box input")?.value || "";

    alert(
      `출발지: ${start}\n도착지: ${end}\n날짜: ${date}\n여행 타입: ${tripType}\n인원: ${passenger}\n프로모션: ${promo}`,
    );
  });
});

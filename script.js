// String Counter
const inputText = document.querySelector("#input-text");
const chrCount = document.querySelector("#char-count-str");

inputText.addEventListener("input", () => {
  let text = inputText.value;
  let count = text.length;

  if (count > 100) {
    chrCount.style.color = "red";
  } else {
    chrCount.style.color = "black";
  }
  chrCount.textContent = `Character Count: ${count}`;
});

// Number Counter
const inputNum = document.querySelector("#input-num");
const numCount = document.querySelector("#char-num");

inputNum.addEventListener("input", () => {
  let nums = inputNum.value;
  let numsArr = nums.split("");
  let numberOnly = numsArr.filter((item) => !isNaN(Number(item)));
  let count = numberOnly.length;

  numCount.textContent = `Number Count: ${count}`;
  if (count > 100) {
    numCount.style.color = "red";
  } else {
    numCount.style.color = "black";
  }
});

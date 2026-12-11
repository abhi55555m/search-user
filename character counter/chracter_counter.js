let inp = document.querySelector("input");
let span = document.querySelector("span");

inp.addEventListener("input", function (dts) {
  console.log(dts.target.value); // No quotes — logs the actual input value
});

inp.addEventListener("input", function () {
  let left = 20 - inp.value.length;
  if (left < 0) {
    span.textContent = left

    span.style.color = "red";  
  } else {
    span.textContent = left;
    span.style.color = "black";
    }
});

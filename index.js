const count = document.getElementById("countValue");
const plus = document.getElementById("plusBtn");
const min = document.getElementById("minBtn");
const res = document.getElementById("resBtn");


let counter = 0;

plus.addEventListener("click", () => {
    counter++;
    count.textContent = counter;
    count.style.color = "green";
});

min.addEventListener("click", () => {
    counter--;
    count.textContent = counter;
    count.style.color = "red";
});

res.addEventListener("click", () => {
    counter = 0;
    count.textContent = counter;
    count.style.color = "white";
});

var expences = [];
var ipTitle = document.getElementById("title");
var ipAmount = document.getElementById("amount");
var expenceList = document.getElementById("expenseList");
var totalBox = document.getElementById("total");
window.onload = function () {
    var saved = localStorage.getItem("expences");
    if (saved) {
        expences = JSON.parse(saved);
        renderExpence();
        updateTotal();
    }
};
var handleSubmit = function (e) {
    e.preventDefault();
    var expence = {
        id: Date.now(),
        title: ipTitle.value,
        amount: Number(ipAmount.value)
    };
    expences.push(expence);
    saveLocalStorage();
    renderExpence();
    updateTotal();
};
var renderExpence = function () {
    expenceList.innerHTML = "";
    expences.forEach(function (val) {
        var li = document.createElement("li");
        li.className = "expence-item";
        li.innerHTML = "\n         ".concat(val.title, " - \u20B9").concat(val.amount, "\n         <span class=\"delete-btn\" onclick =\"deleteExpence(").concat(val.id, ")\">X</span>\n        ");
        expenceList.appendChild(li);
    });
};
window.deleteExpence = function (id) {
    expences = expences.filter(function (v) { return v.id !== id; });
    saveLocalStorage();
    renderExpence();
    updateTotal();
};
var updateTotal = function () {
    var total = expences.reduce(function (acc, curr) {
        return acc + curr.amount;
    }, 0);
    totalBox.textContent = total.toString();
};
var saveLocalStorage = function () {
    localStorage.setItem("expences", JSON.stringify(expences));
};

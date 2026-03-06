function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    return value;
    console.log(id, value)
}

function getBalance() {

    const balanceEle = document.getElementById("balance");
    const balance = balanceEle.innerText;
    // console.log("current Blance:", balance);
    return Number(balance);
}

function setBalance(value) {
    const balanceEle = document.getElementById("balance");
    balanceEle.innerText = value;
}
// function history() {
//     const history = document.getElementById("history-container");
//     const newHistory = document.createElement("div");
// }

function showOnly(id) {
    const addMoney = document.getElementById("add-money");
    const cashOut = document.getElementById("cashout");
    const tranfar = document.getElementById("transfer-money")
    const payBill = document.getElementById("pay-bill")
    const transaction = document.getElementById("history");

    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    tranfar.classList.add("hidden");
    payBill.classList.add("hidden");
    transaction.classList.add("hidden");

    const select = document.getElementById(id);
    select.classList.remove("hidden");
}
// dummy data
const dummyMobileNumber = 12345678910;
const dummyPin = 1234;
const dummyCoupon = "coupon1";

// dynamic data
const transactionData = [];

// dynamic numbers from input fields by id
function getInputValues(id) {
    const input = document.getElementById(id);
    const inputValue = input.value;
    const valueToNumber = parseInt(inputValue);
    return valueToNumber;
}
// dynamic selections from input fields by id
function getInputSelect(id) {
    const input = document.getElementById(id);
    const inputValue = input.value;
    return inputValue;
}

// dynamic innertext by id
function getInnerText(id) {
    const el = document.getElementById(id);
    const elInnerText = el.innerText;
    const elToNum = parseInt(elInnerText);
    return elToNum;
}

// set innertext dynamic
function setInnerText(value) {
    const elValue = document.getElementById("current-balance");
    elValue.innerText = value;
}

// add money functionalities
document.getElementById("add-money-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const currentBalance = getInnerText("current-balance");

    const bank = getInputSelect("banks");
    const addAmount = getInputValues("amount-to-add");
    const userBankAccountNumber = getInputValues("user-bank-account-number");
    const userPin = getInputValues("pin-number");

    if (userBankAccountNumber.length < 11 || userBankAccountNumber !== dummyMobileNumber) {
        alert("Account Number Did Not Matched");
        return;
    }
    if (userPin.length < 4 || userPin !== dummyPin) {
        alert("Pin Number is Incorrect");
        return;
    }
    if (addAmount <= 0) {
        alert("This amount cannot be add")
        return;
    }

    const newBalance = currentBalance + addAmount;
    setInnerText(newBalance)

    const data = {
        name: "Add Money",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data)
    console.log(transactionData)
});

// cash out functionalities
document.getElementById("cash-out-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const currentBalance = getInnerText("current-balance");

    const withdrawAmount = getInputValues("amount-to-withdraw")
    const agentNumber = getInputValues("agent-number")
    const userPin = getInputValues("pin-number-for-withdraw")

    if (agentNumber.length < 11 || agentNumber !== dummyMobileNumber) {
        alert("Agent Number is Incorrect");
        return;
    }
    if (userPin.length < 4 || userPin !== dummyPin) {
        alert("Pin Number is Incorrect");
        return;
    }
    if (withdrawAmount <= 0 || withdrawAmount > currentBalance) {
        alert("invalid amount");
        return;
    }

    const newBalance = currentBalance - withdrawAmount;
    setInnerText(newBalance)

    const data = {
        name: "Cash Out",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data)
    console.log(transactionData)
});

// send money functionalities
document.getElementById("send-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const currentBalance = getInnerText("current-balance");

    const amountToSend = getInputValues("amount-to-send")

    const ureAccountNumber = getInputValues("user-account-number")
    const userPin = getInputValues("pin-number-for-send")

    if (ureAccountNumber.length < 11 || ureAccountNumber !== dummyMobileNumber) {
        alert("User Number is not valid");
        return;
    }
    if (userPin.length < 4 || userPin !== dummyPin) {
        alert("Pin is Incorrect");
        return;
    }

    const newBalance = currentBalance - amountToSend;
    setInnerText(newBalance)

    const data = {
        name: "Send Money",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data)
});

// pay bill functionalities
document.getElementById("pay-bill-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const currentBalance = getInnerText("current-balance");

    const billers = getInputSelect("pay-bills")
    const amountToPay = getInputValues("amount-to-pay")

    const billerNumber = getInputValues("biller-number")
    const userPin = getInputValues("pin-number-for-pay-bills")

    if (billerNumber.length < 11 || billerNumber !== dummyMobileNumber) {
        alert("The Number is Invalid");
        return;
    }
    if (userPin.length < 4 || userPin !== dummyPin) {
        alert("Pin is Incorrect");
        return;
    }

    const newBalance = currentBalance - amountToPay;
    setInnerText(newBalance)

    const data = {
        name: "Pay Bill",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data)
});

// get bonus functionalities
document.getElementById("bonus-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const currentBalance = getInnerText("current-balance");

    const couponCode = document.getElementById("coupon-code").value;

    if (couponCode !== dummyCoupon) {
        alert("Coupon Code is Incorrect");
        return;
    }

    const newBalance = currentBalance + 1000;
    setInnerText(newBalance)

    const data = {
        name: "Get Bonus",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data)
});

// transaction functionalities
document.getElementById("transactions-card").addEventListener("click", function () {
    const transactionContainer = document.getElementById("transaction-container");
    transactionContainer.innerHTML = "";

    for (const data of transactionData) {
        const div = document.createElement("div")
        div.innerHTML = `
       <div class="bg-white flex justify-between items-center rounded-xl mx-1 mb-1">
                        <div class="flex items-center">
                            <div class="m-2 rounded-full bg-[#08080820]">
                                <img class="mx-auot p-3" src="./assets/wallet1.png" alt="">
                            </div>
                            <div>
                                <h1 class="font-semibold text-[#08080890]">${data.name}</h1>
                                <p class="text-[.75rem] text-[#08080870]">${data.date}
                                </p>
                            </div>
                        </div>
                        <div class="text-[#08080895] cursor-pointer">
                            <i class="fa-solid fa-ellipsis-vertical"></i>
                        </div>
                    </div>
        `
        transactionContainer.appendChild(div)
    }
})


// cards toggling with dynamic function
function handleToggle(id) {
    const forms = document.getElementsByClassName("form-items");
    for (const form of forms) {
        form.style.display = "none"
    }
    document.getElementById(id).style.display = "block"
}

// cards styles with dynamic function
function toggleStyle(id) {
    const cards = document.getElementsByClassName("cards");
    for (const card of cards) {
        card.classList.remove("bg-[#0874F220]", "border-[#0874F2]"
        )
        card.classList.add("border-[#08080820]")
    }

    document.getElementById(id).classList.remove("border-[#08080820]")
    document.getElementById(id).classList.add("bg-[#0874F220]", "border-[#0874F2]")
}

document.getElementById("add-money-card").addEventListener("click", function () {
    handleToggle("add-money-form")
    toggleStyle("add-money-card")

});

document.getElementById("cash-out-card").addEventListener("click", function () {
    handleToggle("cash-out-form")
    toggleStyle("cash-out-card")

});

document.getElementById("send-money-card").addEventListener("click", function () {
    handleToggle("send-form")
    toggleStyle("send-money-card")

});

document.getElementById("pay-bill-card").addEventListener("click", function () {
    handleToggle("pay-bill-form")
    toggleStyle("pay-bill-card")

});

document.getElementById("get-bonus-card").addEventListener("click", function () {
    handleToggle("get-bonus-form")
    toggleStyle("get-bonus-card")

});

document.getElementById("transactions-card").addEventListener("click", function () {
    handleToggle("transactions")

    toggleStyle("transactions-card")

});
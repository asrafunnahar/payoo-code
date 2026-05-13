document.getElementById("cashout-btn").addEventListener("click",function (){
    //1. get the agent number & validate
    const cashoutNumber = getValueFromInput("cashout-number");
    if(cashoutNumber.length !=11){
        alert("invalid Number");
       return; 
    }



   //2. get the amount 
   const cashoutAmount = getValueFromInput("cashout-amount");

   
    3. get the Current Balance
     
    const currentBalance = getBalance();
    //4. Calculate new Balance
    const newBalance= currentBalance - Number(cashoutAmount);
    console.log(newBalance);
    if (newBalance < 0) {
        alert("invalid Amount");
        return;
    }
    const pin= getValueFormInput("cashout-pin");
    if(pin==="1234"){
        alert("Cashout Successful");
        setBalance(newBalance);
    }else{
       alert("invalid Pin");
       return; 
    }
});









// document.getElementById("cashout-btn").addEventListener("click",function(){
//     //1. get the agent number & validate

//     const cashoutNumberInput = document.getElementById("cashout-number");
//     const cashoutNumber= cashoutNumberInput.value;
//     console.log(cashoutNumber);
//     if(cashoutNumber.length !=11){
//         alert("Invalid Agent Number");
//         return;
//     }


//     //2. get the amount , validate , convert to Number
//     const cashoutAmountInput= document.getElementById("cashout-amount")
//     const cashoutamount= cashoutAmountInput.value;
//     console.log(cashoutAmount);

//     //3. get the Current Balance , validate , convert to Number
//      const balanceElement = document.getElementById("balance");
//      const balance= balanceElement.innerText;
//      console.log(balance);

//     //4. Calculate new Balance
     
//     const newBalance= Number(balance) - Number(cashoutAmount);
//     console.log("new balance" , newBalance);

//     if(newBalance < 0){
//         alert("Invalid Amount");
//         return;
//     }

//     //5. Get the pin and verify
//        const cashoutPinInput = document.getElementById("cashout-pin");
//        const pin = cashoutPinInput.value;
//        if(pin === '1234'){

//          //5-1 true:: show an alert > set Balance
//          alert("cashout successful")
//          balanceElement.innerText=newBalance;
//        } else {
//         //5-2 false:: show an error alert > return 
//         alert("invalid pin");
//         return;
//        }

   
    
// });
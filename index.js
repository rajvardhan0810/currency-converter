// step1
const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// step2
const dropdowns =document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");


// step3 --> put all the curr code in dropdowns
for(let select of dropdowns){
    for(let currCode in countryList){
        let newOption= document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        // step 4.1. if we select the usd then the flag and name of dropdown be change.
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }else if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);

    }
    select.addEventListener("change",(event)=>{
        updateFlag(event.target);
    });
}

// step4.2. flag change when country is selected

const updateFlag=(element)=>{
    let currCode= element.value;
    let countryCode=countryList[currCode];
    let newSrc= `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}


// step 5.--> add eventlistener on btn for change the value of currency and display on the screen.

btn.addEventListener("click",async (event)=>{
    event.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==="" || amtVal <1){
        amtVal=1;
        amount.value="1";
    }

    // console.log(fromCurr.value, toCurr.value);
    let fromCode=fromCurr.value.toLowerCase();
    let toCode=toCurr.value.toLowerCase();


    const URL = `${BASE_URL}/${fromCode}.json`;
    try{
        let response=await fetch(URL);
        let data= await response.json();
        let rate=data[fromCode][toCode];

        let finalAmount= (amtVal * rate).toFixed(2);
        msg.innerText=`${amtVal}  ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
    } catch(error){
        msg.innerText="error fetching exchange rate!";

        console.error(error);
    }
    
});
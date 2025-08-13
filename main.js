//WEB102 CHANGE CALCULATOR
//NPM TEST SUBMITTAL

//START FUNCTION CALCULATE CHANGE
function calculateChange(cashPrice, cashPaid) {         //declared function with two paramenters to determine change due and breakdown of denominations
    var change = cashPaid - cashPrice;                  //quick calc, amount due minus amount received

    if (change < 0) {                                   //conditional checks of if/elseif, handles special cases before computation begins
        return "Insufficient Payment!";                 //if x < 0, text id=output for HTML
    } else if (change === 0) {
        return "Exact Change/No Change Needed!";        //else if x === 0, text id=output for HTML
    }

var money = {                                           //object, stores denonimations of bills&coins
    "ONE HUNDRED": 100,                                 //key=money name aka name of bill/coin
    "FIFTY": 50,                                        //value=number/money value, numerical value for calc
    "TWENTY": 20,                                       
    "TEN": 10,                                          
    "FIVE": 5,
    "ONE": 1,                                           
    "QUARTER": 0.25,
    "DIME": 0.10,
    "NICKEL": 0.05,
    "PENNY": 0.01,
}

var changeDue = change;                                 //remaining change due to customer
var changeActualMoney = {};                             //empty object, how the change is broken down into bills & coins

for (var moneyName in money) {                          //for...in loop, variable in obj, VAR moneyName=key IN money=obj
    var value = money[moneyName];                       //money[moneyName], use obj & text name to determine VAR VAL for corresponding numerical value money[1]
    if (changeDue >= value) {                           //change is due if greater than value identified
        var count = Math.floor(changeDue / value);      //fill&spill downwards to fit remaining change, Math.floor rounds down
        changeActualMoney[moneyName] = count;           //counts out how bills&coins are finalized out, adds count/qty to moneyName association
        changeDue = parseFloat((changeDue - (count * value)).toFixed(2));  //output sentence correct decimals with toFixed(2)
    }                                                   //formula substracts amt given from remaining change
}                                                       //parseFloat converts string back to number & toFixed for decimal
return changeActualMoney;                               //returns breakdown of bills&coins
}                                                       //currently diplays as obj {"ONE":1, "QUARTER":3} liveserver
//END FUNCTION CALCULATECHANGE


//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {                          //function to handle button click event, e is event obj but not used but copied from astroweight calc exer
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input 
                                                                                        //parseFloat converts string to decimal number
    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
                                                                                        //stores result in figureChange
    var outputElement = document.getElementById("output")                               //HTML <p id="output"> sentence change from default
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;    
        } else {
            var change = amountReceived - amountDue;                                      //required for messageChangeDue number reference, outputElement.textContent = "Yes, Change Is Required!"  can be alternate if no number
            var messageChangeDue = `Yes, Change Is Required! Give $${change.toFixed(2)}.`;       //template literals w/ string interpolation ${}
            outputElement.textContent = messageChangeDue;                                        //update to HTML
        }                        
  
    if (typeof figureChange === "string") {                                               //if returns string, blanks out number values   
        document.getElementById("dollars-output").textContent = "";
        document.getElementById("quarters-output").textContent = "";
        document.getElementById("dimes-output").textContent = "";
        document.getElementById("nickels-output").textContent = "";
        document.getElementById("pennies-output").textContent = "";
    } else {
        var endChangeDue = amountReceived - amountDue;
        var totalDollars = Math.floor(endChangeDue);
        var totalCents = parseFloat((endChangeDue - totalDollars).toFixed(2));
        var getOrZero = (key) => figureChange[key] || 0;

        document.getElementById("dollars-output").textContent = `${totalDollars}`;      //returns correct count for demoninations, but did not include HTML labels or use span to not error the NPM TEST pass
        document.getElementById("quarters-output").textContent = `${getOrZero("QUARTER")}`;
        document.getElementById("dimes-output").textContent = `${getOrZero("DIME")}`;
        document.getElementById("nickels-output").textContent = `${getOrZero("NICKEL")}`;
        document.getElementById("pennies-output").textContent = `${getOrZero("PENNY")}`;
    }
}

document.getElementById('calculate-change').onclick = handleClickEvent;                //connects HTML button to function, overules HTML button onclic
//END FUNCTION HANDLECLICKEVENT


//START JS TO LIMIT HTML INPUTS
function enforceTwoDecimalPlaces(e) {                                               //works, limits data entry into number field but requires number before decimal, requires auto prepend 0
    let value = e.target.value;                                                     //Regular expression allows only numbers with up to 2 decimal places

    if (value.startsWith('.') && value.length === 1) {                              //auto-prepend 0 if the user types only the decimal "."
        e.target.value = '0.';                                                      //meaning "." assumes it "0." and if no other entry is zero
        return;                                                                     //valid JS but HTML "." is not a number, aka NaN error
    }                                                                               //workaround is set type="number" instead to type="text", then parse&validate, parseFloat() converts to numbers
                                                                                    //and HTML type="text" oninput="enforceTwoDecimalPlaces(event)"
    if (value.match(/^\.\d{0,2}$/)) {                                               //auto-prepend 0 if value starts with "." followed by digits 0.xxx
        e.target.value = '0' + value;                                               //meaning "0" auto precedes a "." for decimal numbers aka cents
        return;
    }

    const valid = /^(\d+)?(\.\d{0,2})?$/.test(value); //regex"^"=start of the line, "(\d+)" \d=digit +is add ()group any whole number, ?, /'(\.\d{0,2)}/' .=any character but \.\means period \d{0,2} d=digit and 0,2 means between 0 and 2 times
                                                      //the first "?" allows decimal where .5 = 0.5 but also allows non numbers and triggers NaN errors, or no ? but can't enter "." with "0."
    if (!valid) {                                    //If invalid, remove the last character typed, keeps chopping the third decimal
        e.target.value = value.slice(0, -1);         //e.target.value is the input, .slice(start,end) extracts extra decimals 0=first character -1=up to the last character but not including the last character
    }
}
document.getElementById("amount-due").addEventListener("input", enforceTwoDecimalPlaces);
document.getElementById("amount-received").addEventListener("input", enforceTwoDecimalPlaces);
//END JS TO LIMIT HTML INPUTS


//END WEB102 CHANGE CALCULATOR


/*NOTES
#############################################FINAL JS BONUS
//BONUS VERSION JS FUNCTION CHECKS 100% GTG 20250812


//START FUNCTION CALCULATE CHANGE
function calculateChange(cashPrice, cashPaid) {         //declared function with two paramenters to determine change due and breakdown of denominations
    var change = cashPaid - cashPrice;                  //quick calc, amount due minus amount received

    if (change < 0) {                                   //conditional checks of if/elseif, handles special cases before computation begins
        return "Insufficient Payment!";                 //if x < 0, text id=output for HTML
    } else if (change === 0) {
        return "Exact Change/No Change Needed!";        //else if x === 0, text id=output for HTML
    }

var money = {                                           //object, stores denonimations of bills&coins
    "ONE HUNDRED": 100,                                 //key=money name aka name of bill/coin
    "FIFTY": 50,                                        //value=number/money value, numerical value for calc
    "TWENTY": 20,                                       //FOR FINAL, need to add another line to total for HTML DOLLARS
    "TEN": 10,                                          //FOR FINAL, extra subbreakdown bills like coins were done
    "FIVE": 5,
    "ONE": 1,                                           
    "QUARTER": 0.25,
    "DIME": 0.10,
    "NICKEL": 0.05,
    "PENNY": 0.01,
}

var changeDue = change;                                 //remaining change due to customer
var changeActualMoney = {};                             //empty object, how the change is broken down into bills & coins

for (var moneyName in money) {                          //for...in loop, variable in obj, VAR moneyName=key IN money=obj
    var value = money[moneyName];                       //money[moneyName], use obj & text name to determine VAR VAL for corresponding numerical value money[1]
    if (changeDue >= value) {                           //change is due if greater than value identified
        var count = Math.floor(changeDue / value);      //fill&spill downwards to fit remaining change, Math.floor rounds down
        changeActualMoney[moneyName] = count;           //counts out how bills&coins are finalized out, adds count/qty to moneyName association
        changeDue = parseFloat((changeDue - (count * value)).toFixed(2));  //output sentence correct decimals with toFixed(2)
    }                                                   //formula substracts amt given from remaining change
}                                                       //parseFloat converts string back to number & toFixed for decimal
return changeActualMoney;                               //returns breakdown of bills&coins
}                                                       //currently diplays as obj {"ONE":1, "QUARTER":3} liveserver
//END FUNCTION CALCULATECHANGE


//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {                          //function to handle button click event, e is event obj but not used but copied from astroweight calc exer
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input 
                                                                                        //parseFloat converts string to decimal number
    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
                                                                                        //stores result in figureChange
    var outputElement = document.getElementById("output")                               //HTML <p id="output"> sentence change from default
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;    
        } else {
            var change = amountReceived - amountDue;                                      //required for messageChangeDue number reference, outputElement.textContent = "Yes, Change Is Required!"  can be alternate if no number
            var messageChangeDue = `Yes, Change Is Required! Give $${change.toFixed(2)}.`;       //template literals w/ string interpolation ${}
            outputElement.textContent = messageChangeDue;                                        //update to HTML
        }                        
  
    if (typeof figureChange === "string") {                                               //if returns string, blanks out number values   
        document.getElementById("dollars-output").textContent = "";
        document.getElementById("100-output").textContent = "";
        document.getElementById("50-output").textContent = "";
        document.getElementById("20-output").textContent = "";
        document.getElementById("10-output").textContent = "";
        document.getElementById("5-output").textContent = "";
        document.getElementById("1-output").textContent = "";
        document.getElementById("coins-output").textContent = "";
        document.getElementById("quarters-output").textContent = "";
        document.getElementById("dimes-output").textContent = "";
        document.getElementById("nickels-output").textContent = "";
        document.getElementById("pennies-output").textContent = "";
    } else {
        var endChangeDue = amountReceived - amountDue;
        var totalDollars = Math.floor(endChangeDue);
        var totalCents = parseFloat((endChangeDue - totalDollars).toFixed(2));
        var getOrZero = (key) => figureChange[key] || 0;

        document.getElementById("dollars-output").textContent = `${totalDollars}`;          //error, textContent replaces all <p> text (npm test)
        document.getElementById("coins-output").textContent = `${totalCents}`;              //prior <p id="quarters-output">Quarters</p>
        document.getElementById("100-output").textContent = `${getOrZero("ONE HUNDRED")}`;  //now <p>Quarters: <span id="quarters-output"></span><p>
        document.getElementById("50-output").textContent = `${getOrZero("FIFTY")}`;         //added step=".01" min="0" , 2decimals & no negative numbers
        document.getElementById("20-output").textContent = `${getOrZero("TWENTY")}`;        //added onblur="roundDownToTwoDecimals(this)"
        document.getElementById("10-output").textContent = `${getOrZero("TEN")}`;           //onblur required JS function creation
        document.getElementById("5-output").textContent = `${getOrZero("FIVE")}`;           //onblur not required due to function enforceTwoDecimalPlaces
        document.getElementById("1-output").textContent = `${getOrZero("ONE")}`;
        document.getElementById("quarters-output").textContent = `${getOrZero("QUARTER")}`;
        document.getElementById("dimes-output").textContent = `${getOrZero("DIME")}`;
        document.getElementById("nickels-output").textContent = `${getOrZero("NICKEL")}`;
        document.getElementById("pennies-output").textContent = `${getOrZero("PENNY")}`;
    }
}

document.getElementById('calculate-change').onclick = handleClickEvent;                //connects HTML button to function, overules HTML button onclic
//END FUNCTION HANDLECLICKEVENT


//START JS TO LIMIT HTML INPUTS
function enforceTwoDecimalPlaces(e) {                                               //works, limits data entry into number field but requires number before decimal, requires auto prepend 0
    let value = e.target.value;                                                     //Regular expression allows only numbers with up to 2 decimal places

    if (value.startsWith('.') && value.length === 1) {                              //auto-prepend 0 if the user types only the decimal "."
        e.target.value = '0.';                                                      //meaning "." assumes it "0." and if no other entry is zero
        return;                                                                     //valid JS but HTML "." is not a number, aka NaN error
    }                                                                               //workaround is set type="number" instead to type="text", then parse&validate, parseFloat() converts to numbers
                                                                                    //and HTML type="text" oninput="enforceTwoDecimalPlaces(event)"
    if (value.match(/^\.\d{0,2}$/)) {                                               //auto-prepend 0 if value starts with "." followed by digits 0.xxx
        e.target.value = '0' + value;                                               //meaning "0" auto precedes a "." for decimal numbers aka cents
        return;
    }

    const valid = /^(\d+)?(\.\d{0,2})?$/.test(value); //regex"^"=start of the line, "(\d+)" \d=digit +is add ()group any whole number, ?, /'(\.\d{0,2)}/' .=any character but \.\means period \d{0,2} d=digit and 0,2 means between 0 and 2 times
                                                      //the first "?" allows decimal where .5 = 0.5 but also allows non numbers and triggers NaN errors, or no ? but can't enter "." with "0."
    if (!valid) {                                    //If invalid, remove the last character typed, keeps chopping the third decimal
        e.target.value = value.slice(0, -1);         //e.target.value is the input, .slice(start,end) extracts extra decimals 0=first character -1=up to the last character but not including the last character
    }
}
document.getElementById("amount-due").addEventListener("input", enforceTwoDecimalPlaces);
document.getElementById("amount-received").addEventListener("input", enforceTwoDecimalPlaces);
//END JS TO LIMIT HTML INPUTS
#############################################FINAL BONUS JS

--start function 2decimals #3, now we have Math.floor to round down & then we truncate & toFixed(2)
        desire is to limit HTML input to currency specs aka pseudo currency option

function roundDownToTwoDecimals(input) {
    const value = parseFloat(input.value);
    if (!isNaN(value)) {
        const truncated = Math.floor(value * 100) / 100;
        input.value = truncated.toFixed(2);
    } else {
        input.value = '';
    }
}

--start function 2decimals #2, with Math.trunc(), removes all after the decimal w/o rounding, end 0.01 rounding error
        can't fix the HTML truncate with step/min/nor currency option but this can resolve textContent msg output rounding error
        JS/.HTML onblur tbd, similar to round down Math.floor approach
//START FUNCTION TRUNCATE

function truncateToTWoDecimals(num) {                       //substitution for Math.floor round down
    return Math.trunc(num * 100) / 100;                     //works by chopping, then mult/div to keep 2 dec plcs
    }                                                       //for stand alone use JS, num would be changeDue 

OR...                                                       //with HTML step 0.01, min 0, onblur

function truncateInput(input) {                             //HTML onblur="truncateInput(input)" & "this" is the HTML input element
    let val = parseFloat(input.value);                      //val from input, HTML type="number" , parseFloat str to number
    if (!isNaN(val)) {                                      //not not/not NAN for val
        input.value = Math.trunc(val * 100) / 100;          //input/text is val, val is input.val for trunc calc
    }                                                       //HTML ref end for trunc'd/chopped number
}

//END FUNCTION TRUNCATE
--end function 2 decimals #2


--start function 2decimals #1, initial draft cannot limit decimal input either JS or HTML
//START FUNCTION 2DECIMALS, round down Math.floor
function roundDownToTwoDecimals(input) {
    let value = parseFloat(input.value);

    if (!NaN(value)) {                                      //non not a number()
        let roundedDown = Math.floor(value * 100) / 100;    //multiplied to shift decimal & the div'd to shift back
        input.value = roundedDown.toFixed(2);               //toFixed then caps it to two decimals
    } else {
        input.value = "";                                   //if not a valid number
    }
}
    HTML step min onblur doesn't rounddown/chop and incurs rounding error
    <input id="amount-received" type="number" step=".01" min="0" onblur="roundDownToTwoDecimals(this)" placeholder="Amount Received">

//END FUNCTION 2DECIMALS
--end function 2decimals #1

--start handleclickevent #2b, returns totals, bills, coins but working decimal limitation for one cent rounding errors
//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {                          //function to handle button click event, e is event obj but not used but copied from astroweight calc exer
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input 
                                                                                        //parseFloat converts string to decimal number
    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
                                                                                        //stores result in figureChange
    var outputElement = document.getElementById("output")                               //HTML <p id="output">
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;    
        } else {
            outputElement.textContent = "Yes, Change Is Required!"
        }                        
  
    if (typeof figureChange === "string") {                                         
        document.getElementById("dollars-output").textContent = "";
        document.getElementById("100-output").textContent = "";
        document.getElementById("50-output").textContent = "";
        document.getElementById("20-output").textContent = "";
        document.getElementById("10-output").textContent = "";
        document.getElementById("5-output").textContent = "";
        document.getElementById("1-output").textContent = "";
        document.getElementById("coins-output").textContent = "";
        document.getElementById("quarters-output").textContent = "";
        document.getElementById("dimes-output").textContent = "";
        document.getElementById("nickels-output").textContent = "";
        document.getElementById("pennies-output").textContent = "";
    } else {
        var endChangeDue = amountReceived - amountDue;
        var totalDollars = Math.floor(endChangeDue);
        var totalCents = parseFloat((endChangeDue - totalDollars).toFixed(2));
        var getOrZero = (key) => figureChange[key] || 0;

        document.getElementById("dollars-output").textContent = `${totalDollars}`;          //error, textContent replaces all <p> text
        document.getElementById("coins-output").textContent = `${totalCents}`;              //prior <p id="quarters-output">Quarters</p>
        document.getElementById("100-output").textContent = `${getOrZero("ONE HUNDRED")}`;  //now <p>Quarters: <span id="quarters-output"></span><p>
        document.getElementById("50-output").textContent = `${getOrZero("FIFTY")}`;         //added step=".01" min="0" , 2decimals & no negative numbers
        document.getElementById("20-output").textContent = `${getOrZero("TWENTY")}`;        //added onblur="roundDownToTwoDecimals(this)"
        document.getElementById("10-output").textContent = `${getOrZero("TEN")}`;           //onblur required JS function creation
        document.getElementById("5-output").textContent = `${getOrZero("FIVE")}`;
        document.getElementById("1-output").textContent = `${getOrZero("ONE")}`;
        document.getElementById("quarters-output").textContent = `${getOrZero("QUARTER")}`;
        document.getElementById("dimes-output").textContent = `${getOrZero("DIME")}`;
        document.getElementById("nickels-output").textContent = `${getOrZero("NICKEL")}`;
        document.getElementById("pennies-output").textContent = `${getOrZero("PENNY")}`;
    }
}

document.getElementById('calculate-change').onclick = handleClickEvent;                //connects HTML button to function
//END FUNCTION HANDLECLICKEVENT
--end handleclickevent #2b

--start handleclickevent #2
//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {                                                          //function to handle button click event, e is event obj but not used but copied from astroweight calc exer
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input 
                                                                                        //parseFloat converts string to decimal number
    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
                                                                                        //stores result in figureChange
    var outputElement = document.getElementById("output")                               //HTML <p id="output">
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;                                   //text from figureChange, text from calculateChange function
        } else { //make this a formula for total dollars
            outputElement.textContent = JSON.stringify(figureChange);                  //converts JS obj/val to JSON string from figureChange or calculateChange basis
        };                                                                             //currently diplays as obj {"ONE":1, "QUARTER":3} liveserver
                                                                                       //returns changeActualMoney from function calculateChange
    if (typeof figureChange === "string") {
        document.getElementById("dollars-output").textContent = "";
        document.getElementById("100-output").textContent = "";
        document.getElementById("50-output").textContent = "";
        document.getElementById("20-output").textContent = "";
        document.getElementById("10-output").textContent = "";
        document.getElementById("5-output").textContent = "";
        document.getElementById("1-output").textContent = "";
        document.getElementById("coins-output").textContent = "";
        document.getElementById("quarters-output").textContent = "";
        document.getElementById("dimes-output").textContent = "";
        document.getElementById("nickels-output").textContent = "";
        document.getElementById("pennies-output").textContent = "";
    } else {
        var totalDollars = Math.floor(changeDue);
        var totalCents = changeDue - totalDollars;
        var getOrZero = (key) => figureChange[key] || 0;

        document.getElementById("dollars-output").textContent = `${totalDollars}`
        document.getElementById("coins-output").textContent = `${totalCents}`
        document.getElementById("100-output").textContent = `${getOrZero("ONE HUNDRED")}`;
        document.getElementById("50-output").textContent = `${getOrZero("FIFTY")}`;
        document.getElementById("20-output").textContent = `${getOrZero("TWENTY")}`;
        document.getElementById("10-output").textContent = `${getOrZero("TEN")}`;
        document.getElementById("5-output").textContent = `${getOrZero("FIVE")}`;
        document.getElementById("1-output").textContent = `${getOrZero("ONE")}`;
        document.getElementById("quarters-output").textContent = `${getOrZero("QUARTER")}`;
        document.getElementById("dimes-output").textContent = `${getOrZero("DIME")}`;
        document.getElementById("nickels-output").textContent = `${getOrZero("NICKEL")}`;
        document.getElementById("pennies-output").textContent = `${getOrZero("PENNY")}`;
    }
}

document.getElementById('calculate-change').onclick = handleClickEvent;                //connects HTML button to function
--end handleclickevent #2


--start version #1c
//START FUNCTION CALCULATE CHANGE
function calculateChange(cashPrice, cashPaid) {         //declared function with two paramenters to determine change due and breakdown of denominations
    var change = cashPaid - cashPrice;                  //quick calc, amount due minus amount received

    if (change < 0) {                                   //conditional checks of if/elseif, handles special cases before computation begins
        return "Insufficient Payment!";                 //if x < 0, text id=output for HTML
    } else if (change === 0) {
        return "Exact Change/No Change Needed!";        //else if x === 0, text id=output for HTML
    }

var money = {                                           //object, stores denonimations of bills&coins
    "ONE HUNDRED": 100,                                 //key=money name aka name of bill/coin
    "FIFTY": 50,                                        //value=number/money value, numerical value for calc
    "TWENTY": 20,                                       //FOR FINAL, need to add another line to total for HTML DOLLARS
    "TEN": 10,                                          //FOR FINAL, extra subbreakdown bills like coins were done
    "FIVE": 5,
    "ONE": 1,                                           //---TBD---
    "QUARTER": 0.25,
    "DIME": 0.10,
    "NICKEL": 0.05,
    "PENNY": 0.01,
}

var changeDue = change;                                 //remaining change due to customer
var changeActualMoney = {};                             //empty object, how the change is broken down into bills & coins

for (var moneyName in money) {                          //for...in loop, variable in obj, VAR moneyName=key IN money=obj
    var value = money[moneyName];                       //money[moneyName], use obj & text name to determine VAR VAL for corresponding numerical value money[1]
    if (changeDue >= value) {                           //change is due if greater than value identified
        var count = Math.floor(changeDue / value);      //fill&spill downwards to fit remaining change, Math.floor rounds down
        changeActualMoney[moneyName] = count;           //counts out how bills&coins are finalized out, adds count/qty to moneyName association
        changeDue = parseFloat((changeDue - (count * value)).toFixed(2));
    }                                                   //formula substracts amt given from remaining change
}                                                       //parseFloat converts string back to number & toFixed for decimal

return changeActualMoney; //---TBD---                   //returns full obj, need to figure how to display for HTML
}                                                       //currently diplays as obj {"ONE":1, "QUARTER":3} liveserver
//END FUNCTION CALCULATECHANGE

//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {                          //function to handle button click event, e is event obj but not used but copied from astroweight calc exer
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input 
                                                                                        //parseFloat converts string to decimal number
    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
                                                                                        //stores result in figureChange
    var outputElement = document.getElementById("output")                               //HTML <p id="output">
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;                                   //text from figureChange, text from calculateChange function
        } else {
            outputElement.textContent = JSON.stringify(figureChange);                  //converts JS obj/val to JSON string from figureChange or calculateChange basis
        }                                                                              //currently diplays as obj {"ONE":1, "QUARTER":3} liveserver
                                                                                       //returns changeActualMoney from function calculateChange
}
document.getElementById('calculate-change').onclick = handleClickEvent;                //connects HTML button to function
//END FUNCTION HANDLECLICKEVENT
--end version #1c


--start version #1b (corrected from #1a and JS runs accurate but needs to export answer correctly to HTML)
function calculateChange(cashPrice, cashPaid) {         //change due and breakdown
    var change = cashPaid - cashPrice;

    if (change < 0) {                                   //handles special cases before computation begins
        return "Insufficient Payment!";                 //works < 0
    } else if (change === 0) {
        return "Exact Change/No Change Needed!";        //works  === 0
    }

var money = {                                           //object
    "ONE HUNDRED": 100,                                 //key=money name
    "FIFTY": 50,                                        //number=money value
    "TWENTY": 20,
    "TEN": 10,
    "FIVE": 5,
    "ONE": 1,
    "QUARTER": 0.25,
    "DIME": 0.10,
    "NICKEL": 0.05,
    "PENNY": 0.01,
}

var changeDue = change;                                 //remaining change due to customer
var changeActualMoney = {};                             //object, how the change is broken down into bills & coins

for (var moneyName in money) {                          //for...in loop, variable in obj, moneyName=key money=obj
    var value = money[moneyName];
    if (changeDue >= value) {
        var count = Math.floor(changeDue / value);      //fill&spill downwards to fit remaining change
        changeActualMoney[moneyName] = count;           //counts out how bills&coins are finalized out
        changeDue = parseFloat((changeDue - (count * value)).toFixed(2));   //subtract from prior allocation
    }
}

return changeActualMoney;
}
//END FUNCTION CALCULATECHANGE

//START FUNCTION HANDLECLICKEVENT
function handleClickEvent(e) {
    var amountDue = parseFloat(document.getElementById("amount-due").value);            //value from HTML input
    var amountReceived = parseFloat(document.getElementById("amount-received").value);  //value from HTML input

    var figureChange = calculateChange(amountDue, amountReceived);                      //calls function for HTML inputs
    //output-no-changeElement.textContent = "Exact Change/No Change Needed!";
    var outputElement = document.getElementById("output") 
        if (figureChange === "Insufficient Payment!" || figureChange === "Exact Change/No Change Needed!") {
            outputElement.textContent = figureChange;
        } else {
            outputElement.textContent = JSON.stringify(figureChange);                  //converts JS obj/val to JSON string
        }

}
document.getElementById('calculate-change').onclick = handleClickEvent;
--end verion #1b


-- start version #1a (problem returns obj/obj and found logical erros & typos)
function calculateChange(cashPrice, cashPaid) {         //change due and breakdown
    var change = cashPaid - cashPrice;

    if (change < 0) {                                   //handles special cases before computation begins
        return "Insufficient Payment!";                 //works < 0
    } else if (change === 0) {
        return "Exact Change/No Change Needed!";        //works  === 0
    }

var money = {                                           //object
    "ONE HUNDRED": 100,                                 //key=money name
    "FIFTY": 50,                                        //number=money value
    "TWENTY": 20,
    "TEN": 10,
    "FIVE": 5,
    "ONE": 1,
    "QUARTER": 0.25,
    "DIME": 0.10,
    "NICKEL": 0.05,
    "PENNY": 0.01,
}

var changeDue = change;                                 //remaining change due to customer
var changeActualMoney = {};                             //object, how the change is broken down into bills & coins

for (var moneyName in money) {                          //for...in loop, variable in obj, moneyName=key money=obj
    var value = money[moneyName];
    if (changeDue >= value) {
        var count = Math.floor(changeDue / value);      //fill&spill downwards to fit remaining change
        changeActualMoney[moneyName] = count;           //counts out how bills&coins are finalized out
        changeDue = parseFloat((changeDue - (count * value)).toFixed(2));   //subtract from prior allocation
    }
}

return changeActualMoney;
}
--end version #1a


--start version #2 (tried a different way to return coinage)
function calculateChange(cashPrice, cashPaid) {         //exercise instructions hinted for modulo operator
    var changeDue = cashPaid - cashPrice;               //used similar change calc in version #1b

    if (changeDue < 0) {                                   
        return "Insufficient Payment!";
    } else if (changeDue === 0) {
        return "Exact Change/No Change Needed!";
    } else (changeDue > 0) {
        let amtDollars = Math.floor(amount / 100)
        amount = amount % 100

        let amtQuarters = Math.floor(amount / 25)
        amount = amount % 25

        let amtDimes = Math.floor(amount / 10)
        amount = amount % 10

        let amtNickels = Math.floor(amount / 5)
        amount = amount % 5

        let amtPennies = Math.floor(amount / 1)
        return "${amtDollars} dollars, ${amtQuarters} quarters, ${amtDimes} dimes, ${amtNickels} nickels, and ${amtPennies} pennies.";
    }
//console.log(calculateChange(amountDue, amountReceived))
--end version #2




*/
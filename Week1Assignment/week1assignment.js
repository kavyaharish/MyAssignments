function isOddOrEven(number)    {
    if(number%2===0)
        return "Even";
    else
        return "Odd";
}

function numberType(number) {
    
    if(number>0)
        return "Positive Number";
    else if(number<0)
        return "Negative Number";
    else
        return "Zero";
}

function launchBrowser(browserName){
    if(browserName === "chrome")
    {
        console.log("Launching Chrome");
    }
    else
    {
        console.log("Launching"+ browserName);
    }
}

function runTests(testType){
    switch(testType)
    {
        case "smoke":
            console.log(testType);
            break;
        case "sanity":
            console.log(testType);
            break;
        case "regression":
            console.log(testType);
            break;
        default:
            console.log("Running smoke tests");
    }
}
console.log(isOddOrEven(10));
console.log(numberType(-5));

launchBrowser("firefox");
runTests("sanity");
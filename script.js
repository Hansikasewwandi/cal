const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearValue(){
    display.value =" ";
}

function deleteLast(){
    display.value =display.value.slice(0, -1);
}

function previousValue(){
    display.value =display.value.slice(-1);
}

function calculate(){
    try{
        display.value =eval(display.value);
    }
    catch{
        display.value = "Error";
    }
}

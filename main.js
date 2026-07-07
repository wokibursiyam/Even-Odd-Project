function btn() {
    let number = Number(document.getElementById("text").value);

     if (number % 2 === 0) {
        document.getElementById("result").innerText = number + " is Even";
    } 
    else if(Number) {
        document.getElementById("result").innerText = number + " is Odd";
    }
}
btn()
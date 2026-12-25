document.getElementById("submitBtn").addEventListener("click", function() {
    let marks = document.getElementById("marks").value;
    if(marks>=35){
        console.log("You have passed the exam!");
    }
    else{
        console.log("You have failed the exam.");
    }
});
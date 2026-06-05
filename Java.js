function checkPassword(){

    const password =
        document.getElementById("input").value;

    if(password === "1"){

        document.getElementById("Password-form")
            .style.display = "none";

        document.getElementById("second-page")
            .style.display = "block";

    }

}

const mailbox = document.getElementById("mail-button");

mailbox.onclick = function(){

    document.getElementById("second-page").style.display = "none";

    document.getElementById("envelope-page").style.display = "block";

};
const openbutton = document.getElementById("open-button");

openbutton.onclick = function(){

    document.getElementById("envelope-page").style.display = "none";
    
    document.getElementById("qa-page").style.display = "block";

};

const questions = [

    "But first of all, Are you ******?",

    "Have you had a good day today?",

    "Click Yes if you are ready"

];

let currentQuestion = 0;

function nextQuestion(){

    currentQuestion++;

    if(currentQuestion < questions.length){

        document.getElementById("question").textContent =
            questions[currentQuestion];

    }
    else{

        document.getElementById("qa-page").style.display = "none";

        document.getElementById("letter-page").style.display = "block";

    }

}
function noClicked(){

    alert("Too bad 😼");

    nextQuestion();

}
const Donebutton = document.getElementById("done");

Donebutton.onclick = function(){

    document.getElementById("letter-page").style.display = "none";
    
    document.getElementById("thx-page").style.display = "block";

};
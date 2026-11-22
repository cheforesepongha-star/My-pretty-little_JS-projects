const theFirstInput=document.getElementById("First_Input");
    const theSecondInput=document.getElementById("Second_Input");
    const Addition_Button=document.getElementById("add_Button");
    const Subtraction_Button=document.getElementById("subtract_Button");
    const Division_Button=document.getElementById("divide_Button");
    const Multiplication_Button=document.getElementById("multiply_Button");
    const Output=document.getElementById("theOutput");

    

    Addition_Button.addEventListener("click",function(){
        
        addition()
        theFirstInput.value=""
        theSecondInput.value=""
    })
    Subtraction_Button.addEventListener("click",function(){
       
        subtraction()
         theFirstInput.value=""
        theSecondInput.value=""
    })
    Division_Button.addEventListener("click",function(){
       
        division()
         theFirstInput.value=""
        theSecondInput.Value=""
    })
    Multiplication_Button.addEventListener("click",function(){
       
        multiplication()
         theFirstInput.value=""
        theSecondInput.value=""
    })

    function addition(){
        Output.textContent =Number(theFirstInput.value)+Number(theSecondInput.value)
    }
     function subtraction(){
        Output.textContent =Number(theFirstInput.value)-Number(theSecondInput.value)
    }
     function division(){
        Output.textContent =Number(theFirstInput.value)/Number(theSecondInput.value)
    }
     function multiplication(){
        Output.textContent =Number(theFirstInput.value)*Number(theSecondInput.value)
    }
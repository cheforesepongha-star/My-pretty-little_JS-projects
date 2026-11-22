 //this is for home
    const Score_Board=document.getElementById("theScoreBoard")
    
    const Add_One=document.getElementById("theAdd")
    const Add_Two=document.getElementById("theAdd_two")
    const Add_Three=document.getElementById("theAdd_three")

    // this is for guest
    const Guest_ScoreBoard=document.getElementById("theScoreBoard_Guest")
    const Guest_AddOne=document.getElementById("theAdd_Guest")
    const Guest_AddTwo=document.getElementById("theAdd_two_Guest")
    const Guest_AddThree=document.getElementById("theAdd_three_Guest")

    Add_One.addEventListener("click",function(){
      Score_Board.textContent=Number(Score_Board.textContent) +1
        
    })
    Add_Two.addEventListener("click",function(){
        Score_Board.textContent =Number(Score_Board.textContent)+2
    })
    Add_Three.addEventListener("click",function(){
        Score_Board.textContent =Number(Score_Board.textContent)+3
    })
    Guest_AddOne.addEventListener("click",function(){
        Guest_ScoreBoard.textContent =Number(Guest_ScoreBoard.textContent)+1
    })
    Guest_AddTwo.addEventListener("click",function(){
        Guest_ScoreBoard.textContent =Number(Guest_ScoreBoard.textContent)+2
    })
    Guest_AddThree.addEventListener("click",function(){
        Guest_ScoreBoard.textContent =Number(Guest_ScoreBoard.textContent)+3
    })


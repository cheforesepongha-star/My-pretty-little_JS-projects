const theFirst=document.getElementById("firstname");
const theSecond=document.getElementById("lastname");
const theButton=document.getElementById("theButton");
const theOutput=document.getElementById("semi-container")

theButton.addEventListener("click",function(){
 theOutput.textContent=`HI There ${theFirst.value} ${theSecond.value}`
 theFirst.value=""
 theSecond.value=""
})
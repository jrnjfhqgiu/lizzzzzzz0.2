
const cells = document.querySelectorAll(".cell");
let selected = 0;

cells.forEach(c=>{
  c.onclick=()=>{
    if(!c.classList.contains("selected")){
      c.classList.add("selected");
      selected++;
      if(selected>=40){
        document.getElementById("final").style.display="block";
      }
    }
  }
});

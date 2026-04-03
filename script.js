let allBtns = document.querySelectorAll('.buttons button');

let display = document.getElementById('display');

let onOffBtn = allBtns[3];

onOffBtn.addEventListener('click' , ()=>{
  
  display.disabled = !display.disabled;
  if(display.disabled)
  {
    onOffBtn.style.backgroundColor = '#27c827b0';
    display.value = "";
  }
  else
  {
    onOffBtn.style.backgroundColor = '#ff0000f1';
  }
});



// Show value in display by keybord
const allowedKeys = ['0','1','2','3','4','5','6','7','8','9','+','-','*','/','.'];
window.addEventListener('keypress' , (e)=>{
  e.preventDefault();
  if(display.disabled) return ;
  display.focus();
  if(allowedKeys.includes(e.key))
  {
    display.value += e.key;
  }
  
  if(!display.disabled)
  {
    if(e.key === "Enter" || e.key === "=")
    {
      calculating();
    }
  }
});

allBtns.forEach((btn) =>{
  btn.addEventListener('click' , (e)=>{
    if(display.disabled) return ; 
    let clickedBtn = e.target.innerText;
    display.value += clickedBtn;

    if(clickedBtn === '=')
    {
      calculating();
    }
  })
});



function calculating()
{
  alert();
}

const note=document.getElementById("input");
const add=document.getElementById("add");
const display=document.getElementById("displayNotes")
const list=document.getElementById("notesList")
 const clear=document.getElementById("clear")
// localStorage.removeItem("noteKey");
// const savedNote= JSON.parse(localStorage.getItem("noteKey")) || [];

let  savedRaw=localStorage.getItem("noteKey");
let savedNote= [];

if(savedRaw){
  try{
    savedNote=JSON.parse(savedRaw);
    if(!Array.isArray(savedNote)) savedNote=[savedNote];
  }catch{
    savedNote=[savedRaw];
  }

}

function displayNote(){
  list.innerHTML=""
  for(let i=0;i<savedNote.length;i++){
    const li=document.createElement("li");
    const del=document.createElement("button");
    del.innerText="DELETE"
    del.onclick=()=>{
      savedNote.splice(i,1);
      localStorage.setItem("noteKey",JSON.stringify(savedNote));
      displayNote()
    }
    li.innerText=savedNote[i];
     list.appendChild(li);
     li.appendChild(del);
const edit=document.createElement("button");
edit.innerText="EDIT";
li.appendChild(edit);
edit.onclick=()=>{
note.value=savedNote[i];
savedNote.splice(i,1);
localStorage.setItem("noteKey",JSON.stringify(savedNote));
displayNote();    
}

  }
 
}

displayNote();

add.onclick=()=>{
  const input=note.value;
  if(input){
 savedNote.push(input);
localStorage.setItem("noteKey",JSON.stringify(savedNote));
displayNote();
note.value=""
  }
 

  // localStorage.setItem("noteKey",input);
  // display.innerText=input;
  // note.value=""

}
clear.onclick=()=>{
  localStorage.removeItem("noteKey")
  savedNote = [];
  displayNote();
 

}
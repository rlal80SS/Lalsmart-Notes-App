let notes = JSON.parse(localStorage.getItem("notes")) || [];

const container = document.getElementById("notesContainer");

function saveNotes(){
localStorage.setItem("notes",JSON.stringify(notes));
}

function displayNotes(filter=""){

container.innerHTML="";

let sortedNotes=[...notes].sort((a,b)=>b.pinned-a.pinned);

sortedNotes
.filter(note=>note.text.toLowerCase().includes(filter.toLowerCase()))
.forEach((note,index)=>{

let div=document.createElement("div");
div.className="note";
div.style.background=note.color;

div.innerHTML=`

<span class="pin" onclick="togglePin(${index})">
${note.pinned ? "📌" : "📍"}
</span>

<p>${note.text}</p>

<small>${note.time}</small>

<p class="summary">${note.summary || ""}</p>

<div class="note-buttons">

<button onclick="editNote(${index})">✏️</button>

<button onclick="deleteNote(${index})">🗑</button>

<button onclick="summarizeNote(${index})">🧠</button>

<button onclick="shareNote(${index})">📤</button>

</div>
`;

container.appendChild(div);

});

updateStats();
}

function addNote(){

let text=document.getElementById("noteText").value.trim();
let color=document.getElementById("noteColor").value;

if(text==="") {
    alert("Enter your notes here...");
    return;
}

let note={
text:text,
color:color,
pinned:false,
time:new Date().toLocaleString(),
summary:""
};

notes.push(note);

document.getElementById("noteText").value="";

saveNotes();
displayNotes();

}

function deleteNote(index){

notes.splice(index,1);

saveNotes();
displayNotes();

}

function editNote(index){

let newText=prompt("Edit note:",notes[index].text);

if(newText!==null){

notes[index].text=newText;
notes[index].time=new Date().toLocaleString();

saveNotes();
displayNotes();

}

}

function togglePin(index){

notes[index].pinned=!notes[index].pinned;

saveNotes();
displayNotes();

}

function summarizeNote(index){

let text = notes[index].text;

let sentences = text.split(". ");

if(sentences.length <= 2){
notes[index].summary = text;
}else{

let summary = sentences.slice(0,2).join(". ");

notes[index].summary = summary + "...";
}

saveNotes();
displayNotes();

}

function shareNote(index){

let text = notes[index].text;

let url = "https://wa.me/?text=" + encodeURIComponent(text);

window.open(url,"_blank");

}

document.getElementById("search").addEventListener("input",(e)=>{
displayNotes(e.target.value);
});

document.getElementById("toggleMode").onclick=()=>{
document.body.classList.toggle("dark");
}

function updateStats(){

let totalNotes=notes.length;

let pinnedNotes=notes.filter(n=>n.pinned).length;

let words=0;
let chars=0;

notes.forEach(note=>{

words+=note.text.split(" ").length;

chars+=note.text.length;

});

document.getElementById("totalNotes").innerText=totalNotes;
document.getElementById("pinnedNotes").innerText=pinnedNotes;
document.getElementById("totalWords").innerText=words;
document.getElementById("totalChars").innerText=chars;

}

displayNotes();
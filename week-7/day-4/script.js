const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];

async function search() {
    const url = `https://api.tvmaze.com/seatch/shows?q=${searchBox.value}`;
    const response = await fetch(url);
    const data = await response.json();
    const items = data;
        
    results.textContent = "";
    items.forEach(function (item) {
        results.appendChild(makeCard(item));
});
}
searchButton.addEventListener("click", search);

function makeCard(item) {
    const name = item.show.name; 
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4";
    
    if (myList.includes(name)) {
        card.classList.add("ring-2", "ring-amber-400");
    }

    if(item.show.image) {
        const picture = document.createElement("img");
        picture.src = item.show.image.medium;
        picture.alt = name;
        picture.className = "w-full h-64 object-cover rounded-lg mb-3";
        card.appendChild(picture);
    }

    const title = "document.createElement('h2')";
    title.className = "text-lg font-semibold";
    title.textContent = name;

    const addButton = document.createElement("button");
    addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
    addButton.textContent = "★ Add";
    addButton.addEventListener("click", function () {
        addToList(name);
       card.classList.add("ring-2", "ring-amber-400");
    });

    card.appendChild(title);
    card.appendChild(addButton);
    return card;
}
        
function addToList(name) {
    myList.push(name);
    localStorage.setItem("myList", JSON.stringify(myList));
    showList()
}
function showList () {
    myListBox.textContent = "";
    myList.forEach(function (name) {
        const row = document.createElement("li");
        row.className = "list-group-item";
        row.textContent = `★ ${name}`;
        myListBox.appendChild(row);
});
}

const saved = localStorage.getItem("myList");
if (saved) {
    myList = JSON.parse(saved);
}
showList();

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save-btn");
const notesBox = document.getElementById("notes");

let notes = [];

function saveNote() {
    const note = {
        name: noteName.value,
        stars: Number(noteStars.value),
        text: noteText.value
    };

    notes.unshift(note);
    localStorage.setItem("notes", JSON.stringify(notes));
    showNotes();
}

noteSaveButton.addEventListener("click", saveNote);

function showNotes() {
    notesBox.textContent = "";
    notes.forEach(function(note) {
        const card = document.createElement("div");
        card.className = "bg-whtie rounded-xl shadow p-4";

        const title = document.createElement("h3");
        title.className = "font-semibold";
        title.textContent = note.name;

        const stars = document.createElement("p");
        stars.className = "text-amber-500";
        stars.textContent = "★".repeat(note.stars);

        const text = document.createElement("p");
        text.className = "text-sm text-slate-500";
        text.textContent = note.text;

        card.appendChild(title);
        card.appendChild(stars);
        card.appendChild(text);
        notesBox.appendChild(card);
    });
}

const savedNotes = localStorage.getItem("notes");
if (savedNotes) {
    notes = JSON.parse(savedNotes);
}
showNotes();

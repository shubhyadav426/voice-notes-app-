const micBtn = document.getElementById('mic-btn');
const textArea = document.getElementById('text-area');
const saveBtn = document.getElementById('save-btn');
const clearBtn = document.getElementById('clear-btn');
const notesList = document.getElementById('notes-list');

// --- PART 1: SPEECH RECOGNITION SETUP ---

// Browser check (Chrome/Edge support webkit)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition)
{
    const recognition = new SpeechRecognition();

    recognition.continuous = true; // Rukne par bhi sunta rahega
    recognition.lang = 'en-US';    // Hindi ke liye 'hi-IN' kar sakte ho

    // Mic Button Click
    micBtn.addEventListener('click', () =>
    {
        if (micBtn.classList.contains('active'))
        {
            recognition.stop(); // Stop listening
        } else
        {
            recognition.start(); // Start listening
        }
    });

    // Recording Start hui
    recognition.onstart = () =>
    {
        micBtn.classList.add('active'); // CSS animation ON
        micBtn.innerHTML = '<i class="fas fa-stop"></i>'; // Icon change
    };

    // Recording End hui
    recognition.onend = () =>
    {
        micBtn.classList.remove('active'); // CSS animation OFF
        micBtn.innerHTML = '<i class="fas fa-microphone"></i>'; // Icon wapas
    };

    // Jab user bolega (Main Logic)
    recognition.onresult = (event) =>
    {
        const current = event.resultIndex;
        const transcript = event.results[ current ][ 0 ].transcript;
        textArea.value += transcript + ' '; // Text area me jodo
    };

} else
{
    alert("Browser not supported! Please use Google Chrome.");
}

// --- PART 2: LOCAL STORAGE (SAVE NOTES) ---

// 1. Page load hote hi purane notes dikhao
document.addEventListener('DOMContentLoaded', displayNotes);

// 2. Clear Button
clearBtn.addEventListener('click', () =>
{
    textArea.value = '';
});

// 3. Save Button
saveBtn.addEventListener('click', () =>
{
    const text = textArea.value;
    if (text.trim() === '')
    {
        alert("Please speak or write something first!");
        return;
    }

    saveToLocalStorage(text);
    textArea.value = ''; // Save ke baad box khali karo
});

function saveToLocalStorage(note)
{
    let notes = localStorage.getItem('voiceNotes') ? JSON.parse(localStorage.getItem('voiceNotes')) : [];
    notes.push(note);
    localStorage.setItem('voiceNotes', JSON.stringify(notes));
    displayNotes(); // List update karo
}

function displayNotes()
{
    notesList.innerHTML = ''; // Pehle list saaf karo
    let notes = localStorage.getItem('voiceNotes') ? JSON.parse(localStorage.getItem('voiceNotes')) : [];

    notes.forEach((note) =>
    {
        const li = document.createElement('li');
        li.innerText = note;
        notesList.appendChild(li);
    });
}
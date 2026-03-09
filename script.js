// spinner 
const manageSpinner = (status) => {
    if (status) {
        document.getElementById('spinner').classList.remove('hidden');
        document.getElementById('word-container').classList.add('hidden');
    }
    else {
        document.getElementById('spinner').classList.add('hidden');
        document.getElementById('word-container').classList.remove('hidden');
    }
}
// synonyms 
const createElements = (synonyms) => {
    const syn = synonyms.map(item => `<span class="btn">${item}</span>`);
    return syn.join(' ');
}
// remove active class 
const removeActive = () => {
    const allLessonBtn = document.querySelectorAll('.lesson-btn');
    allLessonBtn.forEach(item => {
        item.classList.remove('active');
    })
}
// pronounce word
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

// lessons content 
const lessonContent = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all";
    fetch(url)
    .then(res => res.json())
    .then(finalData => {
        displayLesson(finalData.data);
    })
}
// displaying lessons 
const displayLesson = (lessons) => {
    const lessonContainer = document.getElementById('lesson-container');
    lessonContainer.innerHTML = "";
    lessons.forEach(item => {
        const newDiv = document.createElement('div');
        newDiv.innerHTML = `
            <button id="lesson-btn-${item.level_no}" onclick="loadWordContent(${item.level_no})" class="btn btn-outline btn-primary lesson-btn"><i class="fa-solid fa-book-open"></i> Lesson - ${item.level_no}</button>
        `;
        lessonContainer.appendChild(newDiv);
    })
} 
// load word content 
const loadWordContent = (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(json => {
        removeActive();
        const lessonBtn = document.getElementById(`lesson-btn-${id}`);
        lessonBtn.classList.add('active');
        displayWord(json.data);
        console.log(json.data);
    })
}
// displaying word 
const displayWord = (word) => {
   const wordContainer = document.getElementById('word-container');
   wordContainer.innerHTML = '';

   if (word.length == 0) {
    wordContainer.innerHTML = `
        <div class="col-span-full text-center space-y-6 py-5">
            <img src="./assets/alert-error.png" alt="error" class="mx-auto">
            <p class="text-[#79716B] font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="font-bold text-3xl font-bangla">নেক্সট Lesson এ যান।</h1>
        </div>
    `;
    manageSpinner(false);
    return;
   }

   word.forEach(item => {
    const newDiv = document.createElement('div');
    newDiv.innerHTML = `
        <div class="bg-white rounded-lg flex flex-col text-center space-y-5 py-5 px-10">
            <h1 class="font-bold">${item.word}</h1>
            <p>Meaning /Pronounciation</p>
            <h1 class="font-bangla font-bold">"${item.meaning? item.meaning : "অর্থ পাওয়া যায়নি" } / ${item.pronunciation? item.pronunciation : "Pronunciation পাওয়া যায়নি"}"</h1>
            <div class="flex justify-between items-center">
                <button onclick="loadWordDetails(${item.id})" class="bg-gray-100 btn px-2 py-2"><i class="fa-solid fa-circle-exclamation"></i></button>
                <button onclick="pronounceWord('${item.word}')" class="bg-gray-100 btn px-2 py-2"><i class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>
    `;
    wordContainer.appendChild(newDiv);
   })
   manageSpinner(false);
}

// load word details 
const loadWordDetails = (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
    .then(res => res.json())
    .then(json => displayWordDetails(json.data))
}
// displaying word details 
const displayWordDetails = (id) => {
    const modalDetails = document.getElementById('modal-details');
    
    modalDetails.innerHTML = `
            <div class="space-y-3">
                <h1 class="font-bold text-2xl">${id.word} (<i class="fa-solid fa-microphone-lines"></i>: <span class="font-bangla">${id.pronunciation}</span> )</h1>
            <div>
                <h3 class="font-bold">Meaning</h3>
                <p class="font-bangla">${id.meaning}</p>
            </div>
            <div>
                <h3 class="font-bold">Example</h3>
                <p>${id.sentence}</p>
            </div>
            <div>
                <p class="font-bangla text-xl font-bold">সমার্থক শব্দ গুলো</p>
                <div>${createElements(id.synonyms)}</div>
            </div>
            </div>
    `;
    document.getElementById('my_modal_5').showModal();
}

document.getElementById('submit-btn').addEventListener('click', () => {
    const input = document.getElementById('input-search');
    const inputValue = input.value.trim().toLowerCase();

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(json => {
        const filterData = json.data.filter(item => item.word.toLowerCase().includes(inputValue));
        displayWord(filterData);
    })
})



// lesson content (default) 
lessonContent();
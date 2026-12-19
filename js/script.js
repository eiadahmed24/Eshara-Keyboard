// =========================
// ARABIC LETTERS
// =========================

const letters = [

    { letter: "د", image: "د" },
    { letter: "ج", image: "ج" },
    { letter: "ح", image: "ح" },
    { letter: "خ", image: "خ" },
    { letter: "ه", image: "ه" },
    { letter: "ع", image: "ع" },
    { letter: "غ", image: "غ" },
    { letter: "ف", image: "ف" },
    { letter: "ق", image: "ق" },
    { letter: "ث", image: "ث" },
    { letter: "ص", image: "ص" },
    { letter: "ض", image: "ض" },


    { letter: "↩", image: "sheen" },
    { letter: "ط", image: "ط" },
    { letter: "ك", image: "ك" },
    { letter: "م", image: "م" },
    { letter: "ن", image: "ن" },
    { letter: "ت", image: "ت" },
    { letter: "ا", image: "ا" },
    { letter: "ل", image: "ل" },
    { letter: "ب", image: "ب" },
    { letter: "ي", image: "ي" },
    { letter: "س", image: "س" },
    { letter: "ش", image: "ش" },

    { letter: "ال", image: "ال" },
    { letter: "ظ", image: "ظ" },
    { letter: "ز", image: "ز" },
    { letter: "و", image: "و" },
    { letter: "ة", image: "ة" },
    { letter: "ى", image: "ى" },
    { letter: "لا", image: "لا" },
    { letter: "ر", image: "ر" },
    { letter: "ؤ", image: "ؤ" },
    { letter: "ء", image: "ء" },
    { letter: "ئ", image: "ئ" },
    { letter: "⬆", image: "yaa" }

];


// =========================
// ELEMENTS
// =========================

const keyboard = document.getElementById("keyboard");

const outputBox = document.getElementById("outputBox");

const placeholder = document.getElementById("placeholder");

const clearBtn = document.getElementById("clearBtn");

const backspaceBtn = document.getElementById("backspaceBtn");

const typingInput = document.getElementById("typingInput");

const spaceBtn = document.getElementById("spaceBtn");


// =========================
// CREATE KEYBOARD
// =========================

letters.forEach(item => {

    const button = document.createElement("button");

    button.className = "key";

    button.innerHTML = `

        <span>${item.letter}</span>

        <img
            src="images/${item.image}.jpg"
            alt="إشارة حرف ${item.letter}"
        >

    `;

    button.addEventListener("click", function () {

        addSign(item);

    });

    keyboard.appendChild(button);

});


// =========================
// ADD SIGN TO OUTPUT
// =========================

function addSign(item) {

    placeholder.style.display = "none";

    const image = document.createElement("img");

    image.src = `images/${item.image}.jpg`;

    image.className = "output-sign";

    image.alt = `إشارة حرف ${item.letter}`;

    outputBox.appendChild(image);

}

// =========================
// ADD SPACE
// =========================

function addSpace() {

    placeholder.style.display = "none";

    // Prevent multiple spaces
    if (
        outputBox.lastElementChild &&
        outputBox.lastElementChild.classList.contains("space-symbol")
    ) {
        return;
    }

    const space = document.createElement("span");

    space.className = "space-symbol";

    space.style.width = "30px";

    outputBox.appendChild(space);

}

// =========================
// ADD NEW LINE
// =========================

function addNewLine() {

    const newLine = document.createElement("div");

    newLine.className = "output-new-line";

    outputBox.appendChild(newLine);

}

// Space button click
spaceBtn.addEventListener("click", addSpace);


// =========================
// DELETE LAST SIGN
// =========================

backspaceBtn.addEventListener("click", function () {

    const lastElement = outputBox.lastElementChild;

    if (!lastElement || lastElement === placeholder) {
        return;
    }

    if (lastElement.classList.contains("space-symbol")) {

        lastElement.remove();

    } else {

        lastElement.lastElementChild.remove();

        if (lastElement.children.length === 0) {

            lastElement.remove();

        }

    }

    checkOutput();

});

// =========================
// CLEAR ALL
// =========================

clearBtn.addEventListener("click", function () {

    outputBox.querySelectorAll(".output-word, .space-symbol")
        .forEach(element => element.remove());

    checkOutput();

});


// =========================
// ADD SIGN TO OUTPUT
// =========================

function addSign(item) {

    placeholder.style.display = "none";

    let currentWord = outputBox.querySelector(".output-word:last-of-type");

    if (!currentWord || outputBox.lastElementChild.classList.contains("space-symbol")) {

        currentWord = document.createElement("div");

        currentWord.className = "output-word";

        outputBox.appendChild(currentWord);

    }

    const image = document.createElement("img");

    image.src = `images/${item.image}.jpg`;

    image.className = "output-sign";

    image.alt = `إشارة حرف ${item.letter}`;

    currentWord.appendChild(image);

}


// =========================
// CHECK OUTPUT
// =========================

function checkOutput() {

    const hasContent = outputBox.querySelector(
        ".output-sign, .space-symbol"
    );

    if (!hasContent) {

        placeholder.style.display = "block";

    }

}

// =========================
// PHYSICAL KEYBOARD INPUT
// =========================

document.addEventListener("keydown", function (event) {

    if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }

    // Arabic letters
    const selectedLetter = letters.find(item => item.letter === event.key);

    if (selectedLetter) {

        addSign(selectedLetter);

    }

    // Backspace
    else if (event.key === "Backspace") {

        event.preventDefault();

        backspaceBtn.click();

    }

    // Space
    else if (event.code === "Space") {

        event.preventDefault();

        addSpace();

    }

    // Enter = New Line
    else if (event.key === "Enter") {

        event.preventDefault();

        addNewLine();

    }

    // Escape = Clear
    else if (event.key === "Escape") {

        clearBtn.click();

    }

});

// =========================
// LEFT SHIFT = AL
// =========================

document.addEventListener("keydown", function (event) {

    if (event.code === "ShiftLeft") {

        const alLetter = letters.find(item => item.letter === "ال");

        if (alLetter) {
            addSign(alLetter);
        }

    }

});


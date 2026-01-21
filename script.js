const textarea = document.querySelector("textarea")
const choicesContainer = document.querySelector(".choiceContainer")
let choices = []
let isRandoming = false
textarea.addEventListener("input", () => {
    choices = textarea.value.replaceAll(/,\s+|\s+,/gm, ',').replaceAll('\n', '').split(",")
    createChoices(choices)
})
textarea.addEventListener("keydown", (e) => {
    if (e.key == "Enter" && isRandoming == false) {
        textarea.value = ``
        e.preventDefault()
        isRandoming = true
        textarea.disabled = true;
        random()
    } 
})
function createChoices(choices) {
    let string = ''
    for (element of choices) {
        if (element == '' || element.trim().length == 0) {
            continue
        } else {
            string += `
            <div class="choice">
                ${element}
            </div>`
        }
    }
    choicesContainer.innerHTML = string
}
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
async function random() {
    let choice = document.querySelectorAll(".choice")
    if (choice == 0 || choice[0] == undefined) {
        return
    }
    let previous = null
    for (let i = 0; i < Math.min(choice.length + 5, 200); i++) {
        console.log()
        let random = Math.floor(Math.random() * choice.length)
        if (previous == null) {
            previous = random
        } else {
            if (previous == random) {
                continue
            }
            choice[previous].classList.value = "choice"
            previous = random
        }
        choice[random].classList.value = "choice active"
        await sleep(50)
    }
    isRandoming = false
    textarea.disabled = false;
}
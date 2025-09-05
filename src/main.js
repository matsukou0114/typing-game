let i = 0;

const words = [];
const wordElement = document.querySelector("#word");
wordElement.textContent = "";

let resetFlag = false;
const inputElement = document.querySelector("#input-word")
let timerId
const scoreElement = document.querySelector("#score-area")
let score = 0
let tokuten = 0



const inputWord = (event) => {
    const firstUnderScore = inputElement.textContent.indexOf('_')
    console.log(inputElement.textContent.substring(0, firstUnderScore) + event.key)

    if (event.key.length == 1 && event.key.match(/[a-zA-Z]/g) && event.key == words[i][firstUnderScore]) {
        inputElement.textContent = inputElement.textContent.substring(0, firstUnderScore) + event.key + inputElement.textContent.substring(firstUnderScore + 1)
        console.log(inputElement.textContent)
    }
    if (inputElement.textContent == words[i]) {
        score++
        scoreElement.textContent = "score:" + score

        scoreElement.textContent = "すごい！"
        setTimeout(() => {
            scoreElement.textContent = "";
        }, 500);

        setTimeout(displayTimerr, 500)
        i++
    }

    // if(inputElement.textContent.length==10){
    //     document.removeEventListener("keydown", inputWord);
    // }
}

const displayTimerr = () => {
    inputElement.textContent = "";
    inputElement.textContent = "";
    for (let j = 0; j < words[i].length; j++) {
        inputElement.textContent += "_";
    }
    wordElement.textContent = words[i];
    console.log(i, words[i]);
    if (i >= words.length) {
        resetFlag = true;
    }
}



const timerArea = document.querySelector("#timer-area")
const message = document.querySelector("#finish-word")
let timerCount = 30
const timer = () => {
    timerId = setInterval(() => {
        timerCount--;
        timerArea.textContent = "残り" + timerCount + "秒";
        if (timerCount == 0) {
            tokuten = score
            reset();
            scoreElement.textContent = "score:" + tokuten + "語"
            message.textContent = "お疲れさまでした。" + tokuten + "語です。自動的にランキングに保存されました。"
            post();
        }
    }, 500)

}


const start = () => {

    // timerId = setInterval(displayTimerr, 3000)
    if (!resetFlag) {
        displayTimerr();
        timer();
        document.addEventListener("keydown", inputWord);
        resetFlag = true
    } else {
        console.log("リセット押してください")
    }

}


const reset = () => {
    console.log("reset");
    wordElement.textContent = "";
    i = 0;
    resetFlag = false;
    inputElement.textContent = "";
    document.removeEventListener("keydown", inputWord);
    clearInterval(timerId);
    timerCount = 30;
    score = 0
    timerArea.textContent = "";
    message.textContent = ""
    scoreElement.textContent = ""
}

// const timerArea = document.querySelector("#timer-area")


const getWord = async () => {
    try {
        const response = await fetch('word.json');
        const data = await response.json();
        console.log(data);
        words.push(...data.words);
    } catch (error) {
        console.error('error', error);
    }
};
await getWord();
console.log(words);

const post = async () => {
    console.log("post", tokuten)
    try {
        const resp = await fetch('/post-score', { method: 'POST', headers: { "Content-Type": "application/json" }, body: JSON.stringify({ score: tokuten }) })
        console.log(resp)
    }
    catch (error) {
        console.log(error)
    }
}

const Delete = async () => {
    console.log("delete")
    alert("これまでのランキングデータを消去しました")
    await fetch("/all-delete", { method: "delete" })
}


// const inputWord = (event) => {
//     const inputElement = document.querySelector("#input-word")
//     if (event.key.length == 1 && event.key.match(/[a-zA-Z]/g)) {
//         inputElement.textContent += event.key
//     }
//     if (event.key == "Backspace") {
//         inputElement.textContent = inputElement.textContent.slice(0, -1);
//     }
//     // if(inputElement.textContent.length==10){
//     //     document.removeEventListener("keydown", inputWord);
//     // }
// }
// document.addEventListener("keydown", inputWord);

globalThis.start = start;
globalThis.reset = reset;
globalThis.post = post;
globalThis.Delete = Delete;
























// function ransuu() {
//     const list = [];
//     const rd = Math.floor(Math.random() * words.length);
//     for (let j = 0; j < words.length; j++) {
//         if (rd in list) {
//             ransuu();
//         } else {
//             list.push(rd);
//         }
//     }
//     return list;
// }
// console.log(ransuu());

// const list = [];

// const wordElement = document.querySelector("#word");
// const displayTimerr = setInterval(() => {
//     wordElement.textContent = words[i];
//     var rd = Math.floor(Math.random() * 101);
//     console.log(i, words[i]);
//     console.log(rd);
//     i++;
//     if (i >= words.length) {
//         clearInterval(displayTimerr);
//     }
// }, 100)

// const list = [];
// const wordElement = document.querySelector("#word");
// const displayTimerr = setInterval(() => {
//     wordElement.textContent = words[i];

//     var random = ransuu();
//         list.push(random);
//         console.log(i, words[random], random);
//         i++;

//     if (i >= words.length) {
//         clearInterval(displayTimerr);
//     }
// }, 100)

// function ransuu(){
//     let random = Math.floor(Math.random() * words.length - 1);
//     if (random in list){
//         random = ransuu();
//     }
//     return random;
// }

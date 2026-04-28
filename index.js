
// login form logic

const form = document.querySelector("#login-form")
const loginPage = document.querySelector(".Login")
const dashBoard = document.querySelector(".dashboard")

const name = localStorage.getItem("name") 




if (name){
    changeDisplay(loginPage,dashBoard,"none","grid")
    displayName(name)
}




form.addEventListener("submit",(e) => {
    e.preventDefault()
    const data = new FormData(e.target);
    const name = data.get("name")
    if (name != ""){
        localStorage.setItem("name", name);
        changeDisplay(loginPage,dashBoard,"none","grid")
        displayName(name)
    }
})


// login form end





// audio element logic

const musicButton = document.querySelector("#audio-player")
const pauseButton = document.querySelector(".pause")
const playButton = document.querySelector(".play")
const audio = document.querySelector("audio")

musicButton.addEventListener("click",() => {
    if (musicButton.dataset.on == "false"){
        changeDisplay(pauseButton,playButton,"none","flex")
        musicButton.dataset.on = "true"
        audio.play()
    }else{
        changeDisplay(pauseButton,playButton,"flex","none")
        musicButton.dataset.on = "false"
        audio.pause()
    }
})


// audio element end



// dashBoard logic

function displayName(name){
    const nameContainers = document.querySelectorAll(".name")
    nameContainers.forEach((e) => {
        e.innerText = name
    })
}




// dashBoard logic end



// common methods 


function changeDisplay(e1,e2,e1Display,e2Display){
    e1.style.display = e1Display
    e2.style.display = e2Display
}

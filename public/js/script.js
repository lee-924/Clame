

async function checkAcc(name,pass) {
    const res = await fetch('/api/logIn')
    const accs = await res.json()

    const one = await accs.find(p => p.name === name)
    
    if (one?.name === name) {
        createText.style.color = 'red'
        createText.innerHTML = 'Account Already Exists !!'
        setTimeout(() => {
            createText.style.color = 'black'
            createText.innerHTML = 'Create New Account'
       
        },2000)
    }
    else {
        addProfile(name,pass)
        createText.style.color = 'lime'
        createText.innerHTML = 'Account Created !! (go back to log in)'
        setTimeout(() => {
            createText.style.color = 'black'
            createText.innerHTML = 'Create New Account'
       
        },5000)
    }
}


/* Sends data to db */
async function addProfile(name,password) {
    let coins = 0;
    let ballColor = 'red'
    let highScore = 0
    let autoUpgrade = [{
        levelOne: false,
        levelTwo: false,
        levelThree: false,
    }]
    let manualUpgrade = [ {
        levelOne: 0,
        levelTwo: 0,
        levelThree: 0,
    }]
    const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type":"application/json"},
        body: JSON.stringify({name,password,status,coins,ballColor,highScore,autoUpgrade,manualUpgrade})
    })
    const created = await res.json()
    return created
} 



async function findAcc(name,pass) {
    const res= await fetch('/api/logIn')
    const accs = await res.json()

    const one = await accs.find(p => p.name === name)

    if (one?.password === pass) {
        logText.style.color = 'lime'
        logText.innerHTML = 'Logged In succesfully'

        setTimeout(() => {
        logText.style.color = 'black'
        logText.innerHTML = 'Log in'

        },2000)


        localStorage.setItem('acc',name)
        window.location.href = '/home'
    }
    else {
        logText.style.color = 'red'
        logText.innerHTML = 'WRONG PASSWORD'

        setTimeout(() => {
        logText.style.color = 'black'
        logText.innerHTML = 'Log in'

        },2000)
       
    }

}



let playBtn = document.querySelector('.playBtn')
let playText = document.querySelector('.playText')
let playIcon = document.querySelector('.playIcon') 

let lbBtn = document.querySelector('.lbBtn')
let lbText = document.querySelector('.lbText')
let lbIcon = document.querySelector('.lbIcon')

playBtn.addEventListener('mouseenter', () => {
    playText.style.display = 'none'
    playIcon.style.display = 'block'
})



playBtn.addEventListener('mouseleave', () => {
    playText.style.display = 'block'
    playIcon.style.display = 'none'
}) 

lbBtn.addEventListener('mouseenter', () => {
    lbText.style.display = 'none'
    lbIcon.style.display = 'block'
})



lbBtn.addEventListener('mouseleave', () => {
    lbText.style.display = 'block'
    lbIcon.style.display = 'none'
}) 


let logDiv = document.querySelector('.logDiv')
let cancelLogBtn = document.querySelector('.cancelLogBtn')
let logNameBtn = document.querySelector('.logNameInput')
let logPassBtn = document.querySelector('.logPassInput')
let logConfirmBtn = document.querySelector('.confirmLogBtn')

playBtn.addEventListener('click', () => {
    logDiv.style.display = 'flex'
})

cancelLogBtn.addEventListener('click', () => {
    logDiv.style.display = 'none'
})

logConfirmBtn.addEventListener('click', () => {
    let name = logNameBtn.value
    let pass = logPassBtn.value
    logNameBtn.value = ''
    logPassBtn.value = ''


    findAcc(name,pass)
})

let newAccLink = document.querySelector('.newAccLink')
let createNameInput =  document.querySelector('.createNameInput')
let createPassInput =  document.querySelector('.createPassInput')
let createText = document.querySelector('.createText')
let logText = document.querySelector('.logText')
let confirmCreateBtn = document.querySelector('.confirmCreatebtn')
let backtoLogIn = document.querySelector('.backtoLogIn')

newAccLink.addEventListener('click', () => {
    logNameBtn.style.display = 'none'
    logPassBtn.style.display = 'none'
    logText.style.display = 'none';
    logConfirmBtn.style.display = 'none'

    newAccLink.style.display = 'none'
    backtoLogIn.style.display = 'block'


    createNameInput.style.display = 'block'
    createPassInput.style.display = 'block'
    createText.style.display = 'block'
    confirmCreateBtn.style.display = 'block'

    confirmCreateBtn.addEventListener('click', () => {
    let name = createNameInput.value
    let pass = createPassInput.value

    createNameInput.value = ''
    createPassInput.value = ''

    checkAcc(name,pass)
})

})

backtoLogIn.addEventListener('click', () => {

    logNameBtn.style.display = 'block'
    logPassBtn.style.display = 'block'
    logText.style.display = 'block';
    logConfirmBtn.style.display = 'block'

    newAccLink.style.display = 'block'
    backtoLogIn.style.display = 'none'


    createNameInput.style.display = 'none'
    createPassInput.style.display = 'none'
    createText.style.display = 'none'
    confirmCreateBtn.style.display = 'none'

})




let updateBtn = document.querySelector('.updateBtn')
let updateVersion = document.querySelector('.updateVersion')
let updYap = document.querySelector('.updYap')
let updateSvg = document.querySelector('.updateSvg')
let updBtn = document.querySelector('.updBtn')

updateBtn.addEventListener('mouseenter', () => {
        updateSvg.style.transform = 'rotate(180deg)'
        updBtn.style.display = 'block'


})

updateBtn.addEventListener('mouseleave', () => {
    updateSvg.style.transform = 'rotate(-180deg)'
    updBtn.style.display = 'none'

})

updBtn.addEventListener('click', () => {
    window.location.href = '/updates'
})

let feedbackBtn = document.querySelector('.feedbackBtn')

feedbackBtn.addEventListener('click', () => {
    window.location.href = '/feedback'
})


lbBtn.addEventListener('click', () => {
    window.location.href = '/leaderboard'
})

let aboutBtn = document.querySelector('.aboutBtn')

aboutBtn.addEventListener('mouseenter', () => {
    aboutBtn.innerHTML = 'Coming soon'
})

aboutBtn.addEventListener('mouseleave', () => {
    aboutBtn.innerHTML = 'About'
})
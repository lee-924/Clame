let vers = '1.0.3'
let stat = localStorage.getItem('status')
let noti = document.querySelector('.noti')

if (stat===vers) {
    noti.style.display = 'none'
}
else {
    noti.style.display = 'block'
}

let acc = localStorage.getItem('acc')

if (acc===null) {
        console.log(acc)
        setTimeout(() => {
            window.location.href = '/'
        },500)
    }


let userName = document.querySelector('.userName')
userName.innerHTML = acc

async function data(acc) {

    try{
        let res = await fetch(`/api/data?name=${acc}`)
        let person = await res.json()
        

        /* Upgrades */

        let Aupg2 = person.autoUpgrade[0].levelOne
        let Aupg5 = person.autoUpgrade[0].levelTwo
        let Aupg10 = person.autoUpgrade[0].levelThree
        
        let M2 = person.manualUpgrade[0].levelOne
        let M5 = person.manualUpgrade[0].levelTwo
        let M10 = person.manualUpgrade[0].levelThree

        globalThis.highScore = person.highScore


        let m = 0
        if (M2) {
            m = 2
            mbuy2.style.display = 'none'
            mCounter2.style.color = 'lime'
            mCounter2.innerHTML = '+2 Upgrade: on'
        }
        if(M5) {
            m=5
            mbuy5.style.display = 'none'
            mCounter5.style.color = 'lime'
            mCounter5.innerHTML = '+5 Upgrade: on'
        }
        if (M10) {
            m=10
            mbuy10.style.display = 'none'
            mCounter10.style.color = 'lime'
            mCounter10.innerHTML = '+10 Upgrade: on'
        }

        globalThis.cc = m

        
        buy2upg(Aupg2)
        buy5upg(Aupg5)
        buy10upg(Aupg10)


        if (person.coins) {
            count.innerHTML = person.coins
            coin.innerHTML = "clicks: "+ person.coins
            clickObj.style.backgroundColor = person.ballColor

        }
        else {
            count.innerHTML = 0
            coin.innerHTML = "coins: "+0
            clickObj.style.backgroundColor = 'red'
        }
        


    }
    catch (err) {
        console.log(err)
    }
}

data(acc)

async function upgradeBuy(am,n) {
    await fetch('/post/upgrade', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({
            name: acc,
            mode: am,
            level:n,
            coins: clickCount(),
        })
    }) 

}

let autoSaveDiv = document.querySelector('.autoSave')

async function autoSave() {
    autoSaveDiv.style.display = 'block'
    setTimeout(() => {
        autoSaveDiv.style.display = 'none'
    },3000)

    let b = clickCount()
    if (b<highScore) {
        b = highScore

    }
    else {
        b = clickCount()
    }
    await fetch('/post/autoSave', {
        method: 'POST',
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            name: acc,
            coins: clickCount(),
            ballColor: clickObj.style.backgroundColor,
            highScore: b,
        })
    })
    

}

setInterval(() => {
    autoSave()
},180000)


let leaderboardBtnDiv = document.querySelector('.leaderboardBtnDiv')
leaderboardBtnDiv.addEventListener('click', () => {
    autoSave()
    setTimeout(() => {
        window.location.href = '/leaderboard'
    },500)
    
})




let clickObj = document.querySelector('.clickObj')
let count = document.querySelector('.count')
let addCounter = document.querySelector('.addCounter')


function centralCount(num, int) {

    if (int) {
        let c = clickCount()
        let rc = c + num
            coin.innerHTML = 'coins: ' + rc
            count.innerHTML = rc
            

    }
    else {
        let c = clickCount()
        let rc = c - num
            coin.innerHTML = 'coins:' +  rc
            count.innerHTML = rc
            
    }
}



function noOfClicks(cl,int) {

    if(int) {
        
    let v = '+' + String(cl)
    addCounter.style.color = 'lime'
    addCounter.innerHTML = v
    addCounter.style.display = 'block'
        setTimeout(() => {
        addCounter.style.display = 'none'
    }, 200)
    
    
    }
    else {
        let v = '-' + String(cl)
        addCounter.style.color = 'red'
        addCounter.innerHTML = v
    addCounter.style.display = 'block'
        setTimeout(() => {
        addCounter.style.display = 'none'
    }, 500)

}


}


function clickCount() {
    currentCount = Number(count.innerHTML)
    return currentCount
}


function clicks(one,two,three) {
    let c  = one + two + three
    return c

}

clickObj.addEventListener('click', () => {
    c = clickCount()
    cl = 1+cc
    c = 1 + c + cc
    count.innerHTML = c
    count.style.fontWeight = 'bold'
    setTimeout(() => {
        count.style.fontWeight = '100'
    }, 100)

    noOfClicks(cl,true)
    centralCount(0,true)

})



/* All Buttons  */
let upgradeBtnDiv = document.querySelector('.upgradeBtnDiv')
let customizeBtnDiv = document.querySelector('.customizeBtnDiv')
let saveBtnDiv = document.querySelector('.saveBtnDiv')
let homeBtnDiv = document.querySelector('.homeBtnDiv')

let upgradeBtn = document.querySelector('.upgradeBtn')
let customizeBtn = document.querySelector('.customizeBtn')


let upText = document.querySelector('.upText')
let cmText = document.querySelector('.cmText')
let svText = document.querySelector('.svText')
let lbText = document.querySelector('.lbText')
let hmText = document.querySelector('.hmText')

let btnText = document.querySelectorAll('.btnText')
let btnDiv = document.querySelectorAll('.btnDiv')

const hoverBtn = document.querySelector('.hoverBtn')

btnDiv.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
        
        hoverBtn.currentTime = 0
        hoverBtn.play()

        if (btn.classList[0]==='upgradeBtnDiv') {
            upText.style.display = 'block'
        }
        else if (btn.classList[0]==='customizeBtnDiv') {
            cmText.style.display = 'block'
        }
        else if (btn.classList[0]==='saveBtnDiv') {
            svText.style.display = 'block'
        }
        else if (btn.classList[0]==='leaderboardBtnDiv') {
            lbText.style.display = 'block'
        }
        else if (btn.classList[0]==='homeBtnDiv') {
            hmText.style.display = 'block'
        }
    })
})

btnDiv.forEach((btn) => {
    btn.addEventListener('mouseleave', () => {
        if (btn.classList[0]==='upgradeBtnDiv') {
            upText.style.display = 'none'
        }
        else if (btn.classList[0]==='customizeBtnDiv') {
            cmText.style.display = 'none'
        }
        else if (btn.classList[0]==='saveBtnDiv') {
            svText.style.display = 'none'
        }
        else if (btn.classList[0]==='leaderboardBtnDiv') {
            lbText.style.display = 'none'
        }
        else if (btn.classList[0]==='homeBtnDiv') {
            hmText.style.display = 'none'
        }
    })
})

/* back to main menu */

homeBtnDiv.addEventListener('click', () => {
    autoSave()
    setTimeout(() => {
        window.location.href = '/'
    },1000)
    
})

/* Upgrades */

let upgradesDiv = document.querySelector('.upgradesDiv')
let upgCancelBtn = document.querySelector('.upgCancelBtn')

let buySound = document.querySelector('.buySound')

upgradeBtnDiv.addEventListener('click', () => {
    upgradesDiv.style.display = 'block'
})


upgCancelBtn.addEventListener('click', () => {
    upgradesDiv.style.display = 'none'

})

let customizesDiv = document.querySelector('.customizesDiv')
let cuzCancelBtn = document.querySelector('.cuzCancelBtn')

customizeBtnDiv.addEventListener('click', () => {
    customizesDiv.style.display = 'block'
})


cuzCancelBtn.addEventListener('click', () => {
    customizesDiv.style.display = 'none'

})


let colorDiv = document.querySelectorAll('.colorDiv')

colorDiv.forEach((btn) => {
    btn.addEventListener('click', () => {
        let cc = clickCount()
        if (btn.classList[1]==='orange') {
            
            if(cc>500) {
            clickObj.style.backgroundColor = 'orange'
            let v = clickCount()
            v = v - 500
            count.innerHTML = v
            customizesDiv.style.display = 'none'
            autoSave()
            noOfClicks(500,false)
            buySound.currentTime = 0
            buySound.play()
        } 
            else {
                const orangeBtn = btn.querySelector('.og')
                orangeBtn.style.backgroundColor = 'red'
                setTimeout(() => {
                    orangeBtn.style.backgroundColor = 'orange'
                },600)
            } 
        } 

        else if (btn.classList[1]==='lime') {

                if (cc>1000) {
                    clickObj.style.backgroundColor = 'lime'
                    let v = clickCount()
                    v = v - 1000
                    count.innerHTML = v
                    customizesDiv.style.display = 'none'
                    noOfClicks(1000,false)
                    autoSave()
                    buySound.currentTime = 0
                    buySound.play()
                }
                else {
                    const limeBtn = btn.querySelector('.lm')
                    limeBtn.style.backgroundColor = 'red'
                    setTimeout(() => {
                        limeBtn.style.backgroundColor = 'lime'
                    },600)
                }

            }
        else if (btn.classList[1]==='magenta') {

            if (cc>10000) {
                clickObj.style.backgroundColor = 'magenta'
                let v = clickCount()
                    v = v - 1000
                    count.innerHTML = v
                    noOfClicks(10000,false)
                customizesDiv.style.display = 'none'
                autoSave()
                buySound.currentTime = 0
                buySound.play()
            }
            else {
                const magentaBtn = btn.querySelector('.mt')
                magentaBtn.style.backgroundColor = 'red'
                setTimeout(() => {
                    magentaBtn.style.backgroundColor = 'magenta'
                },600)
            }

            
        }
        else if (btn.classList[1]==='blue') {

            if (cc>5000) {
                clickObj.style.backgroundColor = 'blue'
                let v = clickCount()
                    v = v - 5000
                    count.innerHTML = v
                customizesDiv.style.display = 'none'
                noOfClicks(5000,false)
                autoSave()
                buySound.currentTime = 0
                buySound.play()
            }
            else {
                const blueBtn = btn.querySelector('.bl')
                blueBtn.style.backgroundColor = 'red'
                setTimeout(() => {
                    blueBtn.style.backgroundColor = 'blue'
                },600)
            }

            }
    })
    
})


/* SAVE BUTTON */
let checkmark = document.querySelector('.checkmark')
let saveBtn = document.querySelector('.saveBtn')
let saveAudio = document.querySelector('.saveAudio') 

saveBtnDiv.addEventListener('click', () => {
    saveAudio.currentTime = 0;
    saveAudio.play()
    autoSave()
    saveBtn.style.display = 'none'
    checkmark.style.display = 'block'
    saveBtnDiv.style.backgroundColor = 'lime'
    setTimeout(() => {
        saveBtnDiv.style.backgroundColor = 'black'
        saveBtn.style.display = 'block'
        checkmark.style.display = 'none'
    },2000)
})


/* UPGRADES */

let autoBtn = document.querySelector('.autoBtn')
let manualBtn = document.querySelector('.manualBtn')

let autoDiv = document.querySelector('.autoDiv')
let manualDiv = document.querySelector('.manualDiv')

let upgradeChoiceBtn = document.querySelectorAll('.upgradeChoiceBtn')

autoBtn.addEventListener('click', () => {
    autoDiv.style.display = 'flex'
    manualDiv.style.display = 'none'
    
    autoBtn.style.borderRadius = '5px 5px 0px 0px'
    autoBtn.style.backgroundColor = '#201f1f'
    autoBtn.style.borderBottom = 'transparent'

    manualBtn.style.borderRadius = '5px 5px 5px 5px'
    manualBtn.style.backgroundColor = 'black'
    manualBtn.style.borderBottom = '1px solid white'

})
manualBtn.addEventListener('click', () => {
    manualDiv.style.display= 'flex'
    autoDiv.style.display =  'none'

    manualBtn.style.borderRadius = '5px 5px 0px 0px'
    manualBtn.style.backgroundColor = '#201f1f'
    manualBtn.style.borderBottom = 'transparent'

    autoBtn.style.borderRadius = '5px 5px 5px 5px'
    autoBtn.style.backgroundColor = 'black'
    autoBtn.style.borderBottom = '1px solid white'
    
})


let coin = document.querySelector('.coin')



let auto2 = document.querySelector('.auto2')
let auto5 = document.querySelector('.auto5')
let auto10 = document.querySelector('.auto10')

let autoCounter2  = document.querySelector('.autoCounter2')
let autoCounter5 = document.querySelector('.autoCounter5')
let autoCounter10 = document.querySelector('.autoCounter10')


let plusTwo = document.querySelector('.plusTwo')
let plusFive = document.querySelector('.plusFive')
let plusTen = document.querySelector('.plusTen')

let buy2 = document.querySelector('.buy2')
let buy5 = document.querySelector('.buy5')
let buy10 = document.querySelector('.buy10')




function buy2upg(v) {
    if (v) {
        setInterval(()=> {
            centralCount(2,true)
        },1000)
        buy2.style.display = 'none'
        autoCounter2.style.color = 'lime'
        autoCounter2.innerHTML = 'Auto +2 Upgrade: On' 
        
        
    
    }}

buy2.addEventListener('click', () => {
    let c = clickCount()
    if (c>1000) {
        centralCount(1000,false) // coins
        noOfClicks(1000,false)  // +1 counter
        buy2upg(true)
        upgradeBuy('auto','One')
        buySound.currentTime = 0
        buySound.play()
    }
    else {
        buy2.style.backgroundColor = 'red'
        setTimeout(() => {
            buy2.style.backgroundColor = 'darkred'
        },1000)}})


function buy5upg(v) {
    if (v) {
        setInterval(()=> {
            centralCount(5,true)
        },1000)
        buy5.style.display = 'none'
        autoCounter5.style.color = 'lime'
        autoCounter5.innerHTML = 'Auto +5 Upgrade: On' }}

buy5.addEventListener('click', () => {
    let c = clickCount()
    if (c>5000) {
        centralCount(5000,false) // coins
        noOfClicks(5000,false)  // +1 counter
        buy5upg(true)
        upgradeBuy('auto','Two')
        buySound.currentTime = 0
        buySound.play()
    }
    else {
        buy5.style.backgroundColor = 'red'
        setTimeout(() => {
            buy5.style.backgroundColor = 'darkred'
        },1000)}})


function buy10upg(v) {
    if (v) {
        setInterval(()=> {
            centralCount(10,true)
        },1000)
        buy10.style.display = 'none'
        autoCounter10.style.color = 'lime'
        autoCounter10.innerHTML = 'Auto +10 Upgrade: On' }}

buy10.addEventListener('click', () => {
    let c = clickCount()
    if (c>10000) {
        centralCount(10000,false) // coins
        noOfClicks(10000,false)  // +1 counter
        buy10upg(true)
        upgradeBuy('auto','Three')
        buySound.currentTime = 0
        buySound.play()
    }
    else {
        buy10.style.backgroundColor = 'red'
        setTimeout(() => {
            buy10.style.backgroundColor = 'darkred'
        },1000)}})


let mbuy2 = document.querySelector('.mbuy2')
let mbuy5 = document.querySelector('.mbuy5')
let mbuy10 = document.querySelector('.mbuy10')

let mCounter2 = document.querySelector('.mCounter2')
let mCounter5 = document.querySelector('.mCounter5')
let mCounter10 = document.querySelector('.mCounter10')


mbuy2.addEventListener('click', () => {
    mbuy2.style.display = 'none'
    upgradesDiv.style.display = 'none'
    mCounter2.style.color = 'lime'
    mCounter2.innerHTML = '+2 Upgrade: on'
    let v = clickCount()
    if (v>500) {
        centralCount(500,false) 
        noOfClicks(500,false) 
        upgradeBuy('manual','One')
        

        setTimeout(() => {
            window.location.reload()
            buySound.currentTime = 0
            buySound.play()
        },500)
        


    }
})

mbuy5.addEventListener('click', () => {

    mbuy5.style.display = 'none'
    upgradesDiv.style.display = 'none'
    mCounter5.style.color = 'lime'
    mCounter5.innerHTML = '+5 Upgrade: on'
    let v = clickCount()
    if (v>2000) {
        centralCount(2000,false) 
        noOfClicks(2000,false) 
        upgradeBuy('manual','Two')
        setTimeout(() => {
            window.location.reload()
            buySound.currentTime = 0
            buySound.play()
        },500)


    }
})

mbuy10.addEventListener('click', () => {
    mbuy10.style.display = 'none'
    upgradesDiv.style.display = 'none'
    mCounter10.style.color = 'lime'
    mCounter10.innerHTML = '+10 Upgrade: on'
    let v = clickCount()
    if (v>15000) {
        centralCount(15000,false) 
        noOfClicks(15000,false) 
        upgradeBuy('manual','Three')
        setTimeout(() => {
            window.location.reload()
            buySound.currentTime = 0
            buySound.play()
        },500)

    }
})

let newBtn = document.querySelector('.newBtn')
let newDiv = document.querySelector('.newDiv')
let okay = document.querySelector('.okay')
let newPage = document.querySelector('.newPage')


newBtn.addEventListener('click', () => {
    newDiv.style.display = 'block'
})

okay.addEventListener('click', () => {
    newDiv.style.display = 'none'
    localStorage.setItem('status', `${vers}`)
    noti.style.display = 'none'

})
newPage.addEventListener('click', () => {
    newDiv.style.display = 'none'
    window.location.href = '/updates'

})






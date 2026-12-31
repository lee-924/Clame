let sendBtn = document.querySelector('.sendBtn')
let userName = document.querySelector('.name')
let complain = document.querySelector('.complain')

async function sendFeed(name, complain) {
    let status = 'unchecked'
    const res = await fetch('/post/feedback', {
        method: 'POST',
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,complain,status})

    })
    const created = await res.json()
    return created

}

let tbody = document.querySelector('.tbody')

async function getFeed() {
    let res = await fetch('/get/feedback')
    let feedbacks = await res.json()

    let name = await feedbacks.map(n => n.name)
    let feed = await feedbacks.map(n => n.complain)
    let status = await feedbacks.map(n => n.status)

    let v = 1

    for (let i = 0; i<name.length; i++) {

        tbody.innerHTML += `<tr>
        <td>${v}</td>
        <td>${name[i]}</td>
         <td>${feed[i]}</td>
         <td class='status' id='s${v}'>${status[i]}</td> </tr>`

         v++
    }



}

getFeed()


let pText = document.querySelector('.pText')
let checkmark = document.querySelector('.checkmark')
let saveAudio = document.querySelector('.saveAudio')

sendBtn.addEventListener('click', () => {

    saveAudio.currentTime = 0
    saveAudio.play()

    let n = userName.value
    let c = complain.value

    userName.value = '';
    complain.value = '';

    if (c) {
        pText.style.display = 'none'
    checkmark.style.display = 'block'
    sendBtn.style.backgroundColor = 'lime'

    setTimeout(() => {
        sendBtn.style.backgroundColor = 'white'
        sendBtn.style.width = '120px'
        pText.style.display = 'block'
        checkmark.style.display = 'none'
    },1000)
    sendBtn.style.width = '40px'

    sendFeed(n,c)

    } 
    else {
        pText.innerHTML = 'Atleast say something'
        sendBtn.style.backgroundColor = 'red'

    setTimeout(() => {
        pText.innerHTML = 'Confirm & Send'
        sendBtn.style.backgroundColor = 'white'
        
    },1000)

    }

    
})

let backHomeBtn = document.querySelector('.backHomeBtn')

backHomeBtn.addEventListener('click', () => {
    window.location.href = '/'
})


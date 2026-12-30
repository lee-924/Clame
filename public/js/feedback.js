let sendBtn = document.querySelector('.sendBtn')
let userName = document.querySelector('.name')
let complain = document.querySelector('.complain')

async function sendFeed(name, complain) {
    const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,complain})

    })
    const created = await res.json()
    return created

}


let pText = document.querySelector('.pText')
let checkmark = document.querySelector('.checkmark')

sendBtn.addEventListener('click', () => {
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


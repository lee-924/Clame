async function ledPlayers()  {
    let res = await fetch('/get/leaderboard')
    let ppl = await res.json()

    let name = ppl.map(n => n.name)
    let coins = ppl.map(n => n.highScore)
    let ballColor = ppl.map(n => n.ballColor)

    let v = coins.length
    let people = []

    for(let i = 0; i < v; i++) {

        let f = name[i]
        let cf = coins[i]
        let bl = ballColor[i]
        people.push({name:f, coins:cf, ballColor:bl})

}       
    people.sort((a,b) => b.coins - a.coins)
    let rank = 1

for (let v = 0; v < people.length; v++) {
    table.innerHTML += `<tr>
          <td>${rank}</td>
          <td><div class='bllClr' id='${v}'></div></td>
          <td>${people[v].name}</td>
          <td>${people[v].coins}</td>
        </tr> `
    
        let l = document.getElementById(`${v}`)
        l.style.backgroundColor = people[v].ballColor
        rank ++

}
}


let table = document.querySelector('.tbody')

ledPlayers()


let backHomeBtn = document.querySelector('.backHomeBtn')

backHomeBtn.addEventListener('click', () => {
    window.location.href = '/'
})

let returnBtn = document.querySelector('.returnBtn')

returnBtn.addEventListener('click', () => {
    window.location.href = '/home'
})
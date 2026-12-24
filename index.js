let fighters = ["🐉", "🐥", "🐊", "💩", "🦍", "🐢", "🐩", "🦭", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷", "🐆", "🦕", "🦁"]
let stageEl = document.getElementById("stage")
let fightButton = document.getElementById("button")



function randomFighter() {
    let index = Math.floor(Math.random() * fighters.length)
    return fighters[index]
}
function fight() {
    let fighter1 = randomFighter()
    let fighter2 = randomFighter()
    stageEl.textContent = fighter1 + " vs " + fighter2
}
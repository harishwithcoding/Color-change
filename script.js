let main = document.querySelector("main")
let h1 = document.querySelector("h1")
let clrs = document.querySelectorAll(".color")
let randomBtn = document.querySelector(".rendom-clr")
let reset = document.querySelector(".reset")
let history = document.querySelector(".history")


let arr = []
const defaultColor = "black"


function changeClr(e) {
    h1.innerHTML = e.target.id
    h1.style.color = e.target.id
    main.style.backgroundColor = e.target.id
}

function randomClr() {
    let c1 = Math.floor(Math.random() * 256)
    let c2 = Math.floor(Math.random() * 256)
    let c3 = Math.floor(Math.random() * 256)

    h1.innerHTML = `rgb(${c1},${c2},${c3})`
    h1.style.color = `rgb(${c1},${c2},${c3})`

    main.style.backgroundColor = `rgb(${c1},${c2},${c3})`
}

function colorHistory(e) {
    let p = document.createElement("p")
    arr.push(h1.innerHTML)
    arr.map((e) => {
        p.style.backgroundColor = e
        p.id = e
    })
    history.appendChild(p)

    if (arr.length > 5) {
        arr.shift()
        history.firstElementChild.remove()
    }
    let para = document.querySelectorAll('p')
    para.forEach((e) => {
        e.addEventListener("click", (e) => {
            main.style.backgroundColor = `${e.target.id}`
        })
    })

}


function resetAll() {
    const defaultColor = "black"
    h1.innerText = "Color"
    h1.style.color = defaultColor
    main.style.backgroundColor = defaultColor
    history.replaceChildren()
    arr.length = 0
}

clrs.forEach((e) => {
    e.addEventListener("click", (e) => {
        changeClr(e)
        colorHistory(e)
    })
})


randomBtn.addEventListener("click", (e) => {
    randomClr(e)
    colorHistory(e)
})

reset.addEventListener("click", () => {
    resetAll()
})


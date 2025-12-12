
const box = document.createElement("div")
document.body.appendChild(box)


box.style.width = "150px"
box.style.height = "150px"
box.style.backgroundColor = "lightgray"
box.style.marginBottom = "20px"
box.style.backgroundColor = "black  "
box.style.borderRadius = "20px"



function createButton(text, color) {
    const btn = document.createElement("button")
    btn.innerText = text

    btn.style.padding = "10px 20px"
    btn.style.marginRight = "10px"
    btn.style.fontSize = "16px"
    btn.style.backgroundColor = "blue"
    btn.style.borderRadius = "30px"

   
    btn.onclick = () => {
        box.style.backgroundColor = color
    };

    document.body.appendChild(btn)
}


createButton("Qizil", "red")
createButton("Ko‘k", "blue")
createButton("Yashil", "green")
createButton("Sariq", "yellow")
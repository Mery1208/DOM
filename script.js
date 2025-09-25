//let titleElement = document.getElementById("title") //selecciona por id
//let titleElement = document.querySelector("#title") selecciona por clase, id, etiqueta
//titleElement.textContent = "Adiós Bby"

let container = document.createElement("div") //crea un elemento

let titleElement = document.createElement("h1") //crea un elemento h1
titleElement.textContent = "Adiós Bby" //añade texto al h1
titleElement.setAttribute("class", "titleColor") //añade una clase al h1

//titleElement.classList.add("titleColor") //añade o quita una clase al h1 , depende si es add o toggle


container.appendChild(titleElement) //añade un hijo al div, el h1 de arriba lo añade al div

document.body.appendChild(container) //añade un hijo al body, el div de arriba lo añade al body en consola. 
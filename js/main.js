console.log('empezamos')

let botones = document.querySelectorAll('button')
let main = document.querySelector('main')
let h2s = document.querySelectorAll('h2')

let colores = ['red', 'green', 'blue', 'black']

let valorColor 

const cambiarValorDeColor = () => {
    valorColor = 0 
    main.style.backgroundColor = colores[valorColor]
    h2s[1].innerText = `El color actual es ${colores[valorColor]}`
    h2s[1].style.color = 'white'

    botones[0].addEventListener('click', () => {
        valorColor -= 1
        if (valorColor < 0) valorColor = colores.length - 1
        main.style.backgroundColor = colores[valorColor]
        
        h2s[1].innerText = `El color actual es ${colores[valorColor]}`
    })

    botones[1].addEventListener('click', () => {
        valorColor += 1
        if (valorColor >= colores.length) valorColor = 0
        
        main.style.backgroundColor = colores[valorColor]
        
        h2s[1].innerText = `El color actual es ${colores[valorColor]}`
    })
}

const agregarColor = (e) => {
    let form = document.createElement('form')

    main.appendChild(form)

    let input = document.createElement('input')
    input.type = 'color'

    let button = document.createElement('button')
    button.innerText = 'Agregar Color'

    form.appendChild(input)
    form.appendChild(button)

    form.addEventListener('submit', (e) => {
        e.preventDefault()

        colores.push(input.value)
    })
}

const start = () => {    
    agregarColor()

    cambiarValorDeColor()
}

window.onload = start
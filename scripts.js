const form = document.querySelector("form")
const numbers = document.getElementById('numbers')
const minValue = document.getElementById('minValue')
const maxValue = document.getElementById('maxValue')
const repeatNumber = document.getElementById('slider-toggle')




form.onsubmit = (event) => {
    event.preventDefault()

    const quantity = Number(numbers.value)
    const min = Number(minValue.value)
    const max = Number(maxValue.value)
    
    if (min > max) {
        alert("O valor mínimo não pode ser maior que o máximo")
        return
    }

    if (repeatNumber.checked && quantity > (max - min + 1)){
        alert("Não é possivel sortear essa quantidade sem repetir números")
        return
    }

    const results = []

    for (i = 0; i < quantity; i++ ){
    let randomNumber = getRandomNumber(min, max)
    
    if (repeatNumber.checked) {
        while (results.includes(randomNumber)) {
            randomNumber = getRandomNumber(min, max)
        }
    }

    results.push(randomNumber)

    }    

    console.log(`Resultado Final: ${results}`)
}

function getRandomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min
}

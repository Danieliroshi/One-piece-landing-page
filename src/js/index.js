const buttons = document.querySelectorAll('.btn')
const characters = document.querySelectorAll('.character')

buttons.forEach((button, indice) =>{
    button.addEventListener('click', () => {
       
        buttonDeselect()
        characterDeselect()
        
        
        button.classList.add('selected')
        characters[indice].classList.add('selected')
    })
})

function characterDeselect() {
    const characterSelected = document.querySelector('.character.selected')
    if (characterSelected) characterSelected.classList.remove('selected')
}

function buttonDeselect() {
    const  buttonSelected = document.querySelector('.btn.selected');
    if (buttonSelected) buttonSelected.classList.remove('selected')
}

import { createObservable } from './observable.js'
import { state } from './state.js'

const observable = createObservable()
const value = state()

const update = (text, input) => {
    value.setText(text)
    const trueValue = value.getText()
    input.value = trueValue
    observable.notify(trueValue)
}

const setInput = (name) => {
    const input = document.forms[name].getElementsByTagName('textarea')[0]
    input.addEventListener('input', (e) => update(e.target.value, input))
    return input
}

const setObserver = (id) => {
    const element = document.getElementById(id).getElementsByTagName('div')[0]
    element.innerHTML = value.getText()
    const wasHere = observable.toggleSubscribe(id, element)
    if(wasHere) element.innerHTML = ''
} 

const setButtons = () => {
    const readers = document.querySelectorAll('.readers button')

    readers.forEach(button => {
        button.addEventListener('click', () => setObserver(button.id))
    })
}

const input = setInput('publisher')
setButtons()

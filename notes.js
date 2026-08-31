const shelf = document.querySelector('.boss')
const title = document.querySelector('.title')
const content = document.querySelector('.text')
const show_count = document.querySelector('h3')
const form = document.querySelector('form')

let notes = []

form.addEventListener('submit' , function (event) {
    event.preventDefault()

    let note = {
        title : title.value,
        text : content.value
    }

    notes.push(note)
    display()
    form.reset()
})

function display(){
    shelf.innerHTML = ''
    show_count.textContent = " Total Notes : " + notes.length

    notes.forEach( (note,index) => {

        const box = document.createElement('div')
        box.classList.add('box')

        const header = document.createElement('h4')
        header.textContent = note.title

        const matter = document.createElement('p')
        matter.textContent = note.text

        const delBtn = document.createElement('button')
        delBtn.classList.add('btn')
        delBtn.textContent = 'DELETE'

        box.append(header,matter,delBtn)
        shelf.appendChild(box)

        delBtn.addEventListener('click', function () {
            notes.splice(index,1)
            display()
        })

    })
}

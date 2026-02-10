const descriptionInput = document.getElementById('description')
const amountInput = document.getElementById('amount')
const addBtn = document.getElementById('addBtn')
const list = document.getElementById('list')
const totalDisplay = document.getElementById('total')

let total = 0

addBtn.addEventListener('click', () => {
    const description = descriptionInput.value
    const amount = Number(amountInput.value)

    if (description === '' || amount === 0) return

    const li = document.createElement('li')
    li.textContent = `${description}: $${amount}`

    list.appendChild(li)

    total += amount
    totalDisplay.textContent = total

    descriptionInput.value = ''
    amountInput.value = ''
})

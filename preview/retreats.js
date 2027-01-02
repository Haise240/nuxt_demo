// The shore links open the relevant section even on direct navigation.
function revealOption() {
  const section = document.getElementById(location.hash.slice(1))
  if (section instanceof HTMLDetailsElement) section.open = true
}
window.addEventListener('hashchange', revealOption)
revealOption()
for (const link of document.querySelectorAll('.strip a')) {
  link.onclick = () => { document.querySelector(link.hash).open = true }
}

const agenda = document.querySelector('#agenda')
for (const activity of document.querySelectorAll('.activities input')) {
  activity.onchange = () => {
    const choices = [...document.querySelectorAll('.activities input:checked')]
    agenda.textContent = choices.map(item => item.value).join(' → ')
  }
}

const dialog = document.querySelector('dialog')
const form = dialog.querySelector('form')
const [arrival, departure] = form.querySelectorAll('input')
const result = dialog.querySelector('output')
const day = 86400000
const format = new Intl.DateTimeFormat('ru', { dateStyle: 'medium', timeZone: 'UTC' })
dialog.querySelector('.close').onclick = () => dialog.close()
for (const button of document.querySelectorAll('[data-stay]')) {
  button.onclick = () => {
    const overnight = button.dataset.stay === '1'
    form.reset()
    result.textContent = ''
    dialog.querySelector('h2').textContent = button.dataset.title
    dialog.querySelector('.selection').textContent = agenda?.textContent || ''
    form.querySelector('span').textContent = overnight ? 'Заезд' : 'Дата посещения'
    departure.disabled = departure.parentElement.hidden = !overnight
    // Calendar day in North Ossetia (UTC+3).
    arrival.min = new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10)
    departure.min = arrival.min
    dialog.showModal()
  }
}
form.oninput = () => { result.textContent = '' }
arrival.oninput = () => {
  departure.min = arrival.value ? new Date(arrival.valueAsNumber + day).toISOString().slice(0,10) : arrival.min
  if (departure.value < departure.min) departure.value = ''
}
form.onsubmit = event => {
  event.preventDefault()
  const dates = departure.disabled ? format.format(arrival.valueAsDate) :
    format.formatRange(arrival.valueAsDate, departure.valueAsDate) + ' · Ночей: ' + (departure.valueAsNumber - arrival.valueAsNumber) / day
  result.textContent = dates + '. Бронь не создана.'
}

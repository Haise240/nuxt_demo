const skyButtons = document.querySelectorAll('[data-sky]')
for (const button of skyButtons) {
  button.onclick = () => {
    const night = button.dataset.sky === 'night'
    for (const other of skyButtons) other.setAttribute('aria-pressed', String(other === button))
    document.querySelector('.hero').classList.toggle('alternate', night)
    document.querySelector('h1 span').textContent = night ? 'Ночь под' : 'Утро над'
    document.querySelector('h1 em').textContent = night ? 'звёздами' : 'облаками'
    document.querySelector('.intro p').textContent = night
      ? 'Погасите свет на террасе. В тишине Верхнего Мизура над хребтом проступает Млечный Путь.'
      : 'Глэмпинг на склоне в Верхнем Мизуре. Кофе на террасе и горы до самого горизонта.'
  }
}

const options = document.querySelectorAll('[data-size]')
const houses = {
  3: ['Номер на троих', 'Для пары или небольшой семьи. На территории есть бассейн и детская площадка.'],
  6: ['Коттедж на шестерых', 'Отдельный дом для семейной поездки. Для ужина на свежем воздухе можно выбрать беседку с мангалом.'],
  8: ['Коттедж на восемь гостей', 'Удобный вариант для двух семей или компании друзей, которые хотят жить вместе.'],
  11: ['Коттедж на одиннадцать гостей', 'Самый большой вариант для компании. Если гостей больше, можно добавить трёхместный номер.']
}
for (const button of options) {
  button.onclick = () => {
    for (const other of options) other.setAttribute('aria-pressed', String(other === button))
    const [title, description] = houses[button.dataset.size]
    document.querySelector('.result h3').textContent = title
    document.querySelector('.result p').textContent = description
  }
}

const dialog = document.querySelector('dialog')
const [start, end] = dialog.querySelectorAll('input')
const result = dialog.querySelector('output')
const form = dialog.querySelector('form')
const dateLabel = new Intl.DateTimeFormat('ru', { dateStyle: 'medium', timeZone: 'UTC' })
const day = 86400000
dialog.querySelector('.close').onclick = () => dialog.close()
for (const button of document.querySelectorAll('[data-book]')) {
  button.onclick = () => {
    const event = button.dataset.book === 'event'
    dialog.querySelector('h2').textContent = event ? 'День банкета' :
      document.querySelector('.result h3')?.textContent || 'Даты поездки'
    dialog.querySelector('label span').textContent = event ? 'Дата праздника' : 'Заезд'
    end.disabled = end.parentElement.hidden = event
    start.min = new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10) // Moscow time
    end.min = start.min
    form.reset()
    result.textContent = ''
    dialog.showModal()
  }
}
form.oninput = () => { result.textContent = '' }
start.oninput = () => {
  end.min = start.value ? new Date(start.valueAsNumber + day).toISOString().slice(0, 10) : start.min
  if (end.value && end.value < end.min) end.value = ''
}
form.onsubmit = e => {
  e.preventDefault()
  const dates = end.disabled ? dateLabel.format(start.valueAsDate) :
    dateLabel.formatRange(start.valueAsDate, end.valueAsDate) + ' · Ночей: ' + (end.valueAsNumber - start.valueAsNumber) / day
  result.textContent = dates + '. Бронь не создана.'
}
for (const link of document.querySelectorAll('[data-pick]')) {
  link.onclick = () => document.querySelector('[data-size="' + link.dataset.pick + '"]').click()
}

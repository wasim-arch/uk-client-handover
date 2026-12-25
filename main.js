import { brief, quote } from './quote.js'

const byId = id => document.getElementById(id)
const button = byId('estimate')
const count = () => Number(document.querySelector('input[name=count]:checked').value)
let revision = 0

function reset() {
  const n = count()
  revision++
  byId('scope').textContent = n === 1 ? '1 independent inbox' : n + ' independent inboxes'
  byId('brief').href = brief(n)
  byId('totals').hidden = true
  byId('message').textContent = 'Request a dated estimate for the first year, renewal and two years combined.'
  button.disabled = false
}
document.querySelector('fieldset').addEventListener('change', reset)
byId('print').addEventListener('click', () => window.print())
button.addEventListener('click', async () => {
  const ticket = ++revision
  button.disabled = true
  byId('totals').hidden = true
  byId('message').textContent = 'Checking the estimate…'
  try {
    const { asOf, amounts } = await quote(count())
    if (ticket !== revision) return
    byId('message').textContent = asOf + ' · GBP · No VAT charged'
    ;['first','renew','both'].forEach((id,i) => { byId(id).textContent = amounts[i] })
    byId('totals').hidden = false
  } catch {
    if (ticket === revision) byId('message').textContent =
      'No verified price to show. Try again or open the supplier brief to check the current terms.'
  } finally {
    if (ticket === revision) button.disabled = false
  }
})
reset()

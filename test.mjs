import { test } from 'node:test'
import assert from 'node:assert/strict'
import { brief, quote } from './quote.js'

const sample = {
  brand:'Dot & Inbox', market:'GB', status:'prelaunch_estimate', currency:'GBP',
  as_of:'2026-12-25', domain:'one new standard .com', domain_holder:'customer',
  storage_gb_per_inbox:15, term_months:12, inboxes:2, independent_logins:2,
  client_brief_url:'https://dot-and-inbox.wasimt.chatgpt.site/quote/2/',
  can_order:false, can_pay:false, availability_checked:false, binding_quote:false,
  renewal_requires_fresh_approval:true, renewal_price_guaranteed:false,
  vat_charged:false, vat_pence:0, first_year_pence:4839,
  renewal_estimate_pence:4839, two_year_estimate_pence:9678
}
const mock = patch => async () => ({ok:true, json:async () => ({...sample,...patch})})

test('request is count-only and omits credentials and referrer', async () => {
  const value = await quote(2, (url, options) => {
    assert.equal(url, 'https://dot-and-inbox.wasimt.chatgpt.site/api/v1/quotes/2.json?via=builder')
    assert.equal(options.credentials, 'omit')
    assert.equal(options.referrerPolicy, 'no-referrer')
    assert.equal(options.redirect, 'error')
    return mock({})()
  })
  assert.deepEqual(value, { asOf:'25 December 2026', amounts:['£48.39','£48.39','£96.78'] })
})
test('reject invalid counts before a request', async () => {
  for (const n of [0, 6, '2', 1.5, null]) await assert.rejects(quote(n, mock({})), RangeError)
  for (let n=1; n<=5; n++) assert.ok(brief(n).endsWith('/quote/'+n+'/'))
})
test('hide invalid, changed or unavailable offers', async () => {
  for (const patch of [{can_order:true}, {as_of:'2026-02-31'}, {client_brief_url:'https://example.test'},
      {inboxes:3}, {currency:'USD'}, {first_year_pence:4.2}, {two_year_estimate_pence:5},
      {renewal_requires_fresh_approval:false}]) await assert.rejects(quote(2, mock(patch)))
  await assert.rejects(quote(2, async () => ({ok:false})))
})

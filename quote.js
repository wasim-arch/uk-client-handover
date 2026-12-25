const origin = 'https://dot-and-inbox.wasimt.chatgpt.site'
const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' })
const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' })

export function brief(n) {
  if (!Number.isInteger(n) || n < 1 || n > 5) throw new RangeError('Choose one to five inboxes')
  return origin + '/quote/' + n + '/'
}

export async function quote(n, request = fetch) {
  const link = brief(n)
  const response = await request(origin + '/api/v1/quotes/' + n + '.json?via=builder', {
    credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
    cache: 'no-store', signal: AbortSignal.timeout(10000)
  })
  if (!response.ok) throw new Error('Unavailable')
  const q = await response.json()
  const expected = {
    brand: 'Dot & Inbox', market: 'GB', status: 'prelaunch_estimate', currency: 'GBP',
    domain: 'one new standard .com', domain_holder: 'customer', term_months: 12,
    storage_gb_per_inbox: 15, inboxes: n, independent_logins: n, client_brief_url: link,
    can_order: false, can_pay: false, availability_checked: false, binding_quote: false,
    renewal_requires_fresh_approval: true, renewal_price_guaranteed: false,
    vat_charged: false, vat_pence: 0
  }
  const prices = [q.first_year_pence, q.renewal_estimate_pence, q.two_year_estimate_pence]
  if (Object.entries(expected).some(([k,v]) => q[k] !== v) ||
      !prices.every(p => Number.isSafeInteger(p) && p > 0) || prices[0]+prices[1] !== prices[2] ||
      typeof q.as_of !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(q.as_of) ||
      new Date(q.as_of).toISOString().slice(0,10) !== q.as_of) throw new Error('Check the current offer')
  return { asOf: date.format(new Date(q.as_of)), amounts: prices.map(p => gbp.format(p/100)) }
}

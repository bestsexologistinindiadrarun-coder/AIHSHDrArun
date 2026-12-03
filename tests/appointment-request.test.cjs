const test = require('node:test');
const assert = require('node:assert/strict');
const {indiaToday, modeFromQuery, validateRequest, buildMessage, whatsappUrl} = require('../appointment.js');
const today = '2026-12-03';
const request = {visit:'clinic',city:'Agra',patientName:'',date:'',time:'flexible',consent:true};

test('clinic request preserves the Agra route, confirmed fee and enquiry status', () => {
  const {value,error} = validateRequest(request,today);
  assert.equal(error,undefined);
  const message=buildMessage(value);
  assert.match(message,/Agra clinic visit/);
  assert.match(message,/First consultation fee: ₹500 \(Agra clinic\)/);
  assert.match(message,/not a confirmed booking/);
  assert.doesNotMatch(message,/Name:/);
});
test('India video request uses Google Meet and ignores hidden overseas fields', () => {
  const {value} = validateRequest({...request,visit:'online',city:'Bengaluru',country:'USA',timezone:'EST'},today);
  assert.equal(value.country,'India');
  assert.equal(value.timezone,'India Standard Time (IST, UTC+05:30)');
  const message=buildMessage(value);
  assert.match(message,/₹500 \(Google Meet\)/);
  assert.doesNotMatch(message,/USA|EST/);
});
test('overseas request requires physical country and time zone and makes no paid booking promise', () => {
  const overseas={...request,visit:'overseas',city:'London'};
  assert.ok(validateRequest(overseas,today).error);
  assert.ok(validateRequest({...overseas,country:'UK'},today).error);
  assert.ok(validateRequest({...overseas,country:'India',timezone:'IST'},today).error);
  const {value}=validateRequest({...overseas,country:'UK',timezone:'Europe/London'},today);
  const message=buildMessage(value);
  assert.match(message,/availability enquiry only/);
  assert.match(message,/before confirming an appointment or requesting payment/);
  assert.match(message,/Europe\/London/);
  assert.doesNotMatch(message,/₹500/);
});
test('consent and city are required; arbitrary modes and time values are rejected', () => {
  for(const change of [{consent:false},{consent:'true'},{city:'   '},{city:'x'.repeat(81)},{visit:'constructor'},{time:'midnight'}]) {
    assert.ok(validateRequest({...request,...change},today).error);
  }
});
test('dates reject invalid calendar dates and past dates without inventing availability', () => {
  for(const date of ['2026-12-02','2026-02-30','2026-13-04','tomorrow']) {
    assert.ok(validateRequest({...request,date},today).error);
  }
  for(const date of ['',today,'2027-01-02']) {
    assert.equal(validateRequest({...request,date},today).error,undefined);
  }
});
test('India date rolls over at midnight IST regardless of browser time zone', () => {
  assert.equal(indiaToday(new Date('2026-12-03T18:29:59Z')),'2026-12-03');
  assert.equal(indiaToday(new Date('2026-12-03T18:30:00Z')),'2026-12-04');
});
test('message values cannot inject extra lines and URL remains the clinic number', () => {
  const {value}=validateRequest({...request,patientName:'A\nBooking confirmed',city:'Agra & test=1'},today);
  assert.equal(value.patientName,'A Booking confirmed');
  const message=buildMessage(value);
  const url=new URL(whatsappUrl(message));
  assert.equal(url.origin,'https://wa.me');
  assert.equal(url.pathname,'/919927005959');
  assert.deepEqual([...url.searchParams.keys()],['text']);
  assert.equal(url.searchParams.get('text'),message);
});
test('only known non-personal query values select a consultation route', () => {
  assert.equal(modeFromQuery('?visit=online'),'online');
  assert.equal(modeFromQuery('?visit=overseas'),'overseas');
  assert.equal(modeFromQuery('?visit=constructor'),'clinic');
  assert.equal(modeFromQuery('?visit=https://example.com'),'clinic');
  assert.equal(modeFromQuery('?name=Private&city=Delhi'),'clinic');
});

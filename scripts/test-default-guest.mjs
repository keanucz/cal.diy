import { test } from 'node:test';
import assert from 'node:assert/strict';
import { withDefaultGuest } from '../packages/features/bookings/lib/service/defaultGuest.ts';

const guest = 'guest@example.org';
const host = {email:'host@example.org'};
const invite = (guests=[], id=7, collective=true, hosts=[host], booker='booker@example.org') =>
  withDefaultGuest(guests,id,collective,hosts,booker,'7',guest);

test('only the configured collective event adds the guest', () => {
  assert.deepEqual(invite(['other@example.org']),['other@example.org',guest]);
  assert.deepEqual(invite([],8),[]);
  assert.deepEqual(invite([],7,false),[]);
  assert.deepEqual(withDefaultGuest([],7,true,[host],'booker@example.org'),[]);
});
test('skip duplicate invites and defer to collective hosts when connected', () => {
  assert.deepEqual(invite([guest.toUpperCase()]),[guest.toUpperCase()]);
  assert.deepEqual(invite([],7,true,[host],guest),[]);
  assert.deepEqual(invite([],7,true,[{email:guest}]),[]);
  assert.deepEqual(invite([],7,true,[host,{email:'another@example.org'}]),[]);
});

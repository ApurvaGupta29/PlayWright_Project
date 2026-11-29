const { test, expect } = require('@playwright/test');

test('API: GET request returns 200', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.id).toBe(1);
});
/*
id=#
tagname*id (tagname is optional)
classname=. tagname.class
[AN='AV']
*/
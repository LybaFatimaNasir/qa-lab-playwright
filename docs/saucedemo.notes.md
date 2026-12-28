# saucedemo notes

## Happy path (standard_user)
1. Open the site and log in with ...
2. ...

## Locked-out user
- What I did:
- What I saw:

## Restful-Booker check
- GET /ping returned ... (status code)- 201 created
- GET /booking returned ... (status code and shape of the body)

## My observations
- Saudedemo
- The First that would need fixing or logging is the no counter with the add button, only a remove button
- I observed all the pages well. They have basics name like /inventory /inventory-item /cart /checkout-step-one
- The messages that appear when an empty info is added at info at checkout page 
- First Name is required
- Then click 
- Last Name is required
- Then click 
- Postal code is required

The data-test that playwright would need for username, password and login button are:
- data-test="username"
- data-test="password"
- data-test="login-button"


## Jira
- Practice story: SCRUM-5 (locked-out user error)

## 2026-12-28: Phase 0 quiz
- GET /booking returns only IDs
- Automate first:
  1. Valid login: everything else depends on it
  2. Adding item to cart: If a user cannot add any item to cart- then that what is the point of using that application
  3. Successful Check out: After adding an item to cart, next valid step is able to check out with the selected item
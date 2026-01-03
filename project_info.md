#                           One to One Model Relations 
#                           ==========================

📁 Project Structure

project/
│
├── models/
│   ├── User.js
│   └── Profile.js
│
├── routes/
│   ├── user.routes.js
│   └── profile.routes.js
│
├── server.js
└── package.json

==================================================================================

#                                   POSTMAN:
#                                   ========

STEP 1️⃣ Create User
-------------------

* Ab hum user create krenge:

=> one_to_one => POST => http://localhost:3000/user => Body => raw => JSON

{
    "name": "Ishan"
}

=> Send

O/P:
----
{
    "name": "Ishan",
    "_id": "6958eaba90f7dab3e0fe54e2",
    "__v": 0
}

📌 User ID copy kar lo (important)

----------------------------------------------------------------------------------

STEP 2️⃣ Create Profile for that User
------------------------------------

* Ab hum user ki profile create krenge jismei userId present hogi
  or profile create karne ke sath hum user ka data bhi update hoga
  kyuki ye profile es particular user ke liye bani hai tabhi toh
  pata chalga:

* creating profile for user:

=> one_to_one => POST => http://localhost:3000/profile => Body => raw => JSON

{
  "bio": "Node.js developer",
  "userId": "6958eaba90f7dab3e0fe54e2"
}

=> Send

O/P:
----
{
    "bio": "Node.js developer",
    "user": "6958eaba90f7dab3e0fe54e2",  // user id
    "_id": "6958ed2590f7dab3e0fe54e4",   // Profile id
    "__v": 0
}

📌 Ab:
------
. Profile → User linked
. User    → Profile linked

----------------------------------------------------------------------------------

STEP 3️⃣ Get User with Profile (Relation Check)
----------------------------------------------

* Ab hum es user ko get krenge ki iski profile bani yaa nahi:

=> one_to_one => GET => http://localhost:3000/user/6958eaba90f7dab3e0fe54e2 => 

Send => 

O/P:
----
{
    "_id": "6958eaba90f7dab3e0fe54e2",
    "name": "Ishan",
    "__v": 0,
    "profile": {
        "_id": "6958ed2590f7dab3e0fe54e4",
        "bio": "Node.js developer",
        "user": "6958eaba90f7dab3e0fe54e2",
        "__v": 0
}

==================================================================================

* Ab hum apne es project ki git repo banayenge:

Commands:
---------

=> git init

=> git status

----------------------------------------------------------------------------------

* Ab GITHUB pr jaa kr new repo create krenge:

Ab local git repo ko remote se kaise connect kare ??

jaise GitHub se kyuki hume hmara code ab online kahi par rakhna 
hai or uske liye GitHub ek free hoisting service provide krta 
hai code ko save or manage karne ke liye:
   
STEPS:
------
=> google => github => signin => email
                                 password

* Ab hum ek new repo banayenge:
-------------------------------

=> new repository => Repository name => one_to_one

=> public => create repository

Command:
--------
git remote add origin https://github.com/IshanYadav1008/one_to_one.git

* Ab hmri local repo, remote repo se connect ho chuki hai.

==================================================================================

* Ab hum apni local repo ko push krenge:

Commands:
---------

=> git status

=> git add .

=> git commit -m "Applied one to one relation between 2 models"

=> git push origin master
/* =========================//
   Exercise 1: Meaningful names
//========================= */
const currentDate = new Date();
const adultUsers = users.filter(user => user.age > 18);

function calculateDiscount(price, quantity) {
    const DISCOUNT_RATE = 0.1;
    return price * quantity * DISCOUNT_RATE;
}


/* =================================//
   Exercise 2: Single responsibility
//================================ */
function validateUser(userData) {
    if (!userData.email.includes("@")) throw new Error("Invalid email");
    if (userData.age < 18) throw new Error("Must be adult");
}

function normalizeUser(userData) {
    return {
        ...userData,
        email: userData.email.toLowerCase(),
        name: userData.name.trim()
    };
}

async function createUser(userData) {
    validateUser(userData);
    const normalizedUser = normalizeUser(userData);

    await database.save(normalizedUser);
    await emailService.sendWelcome(normalizedUser.email);

    return normalizedUser;
}

async function handleCreateUser(event) {
    event.preventDefault();

    try {
        const userData = getFormData();
        await createUser(userData);
        showSuccess("User created!");
    } catch (error) {
        showError(error.message);
    }
}


/* =================================//
   Exercise 3: Avoid Magic Numbers
//================================ */
const MIN_PASSWORD_LENGTH = 8;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
const HTTP_NOT_FOUND = 404;

if (password.length < MIN_PASSWORD_LENGTH) { }

setTimeout(callback, ONE_DAY_MS);

if (response.status === HTTP_NOT_FOUND) { }

//Task 14:3 Debugging skills //

/* =================================//
   Exercise 1: Console method
//================================ */
console.log("Basic message");
console.log("%cImportant!", "color: red; font-size: 20px;");
console.warn("This might be a problem");
console.error("This is definitely wrong");
console.table(users);
console.group("User Processing");
console.log("Step 1");
console.log("Step 2");
console.groupEnd();
console.time("fetchUsers");
await fetchUsers();
console.timeEnd("fetchUsers");
console.assert(x > 0, "x should be positive");
console.trace("How did we get here?");


/* =================================//
   Exercise 3: Debug the code
//================================ */
function calculateOrderTotal(items) {
    let total = 0;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        total += item.price * item.quantity;
    }
    if (total > 100) {
        total = total * 0.9;
    }

    return total;
}
const order = [
    { name: "Book", price: 15, quantity: 2 },
    { name: "Pen", price: 3, quantity: 5 },
    { name: "Notebook", price: 8, quantity: 3 }
];
console.log(calculateOrderTotal(order));
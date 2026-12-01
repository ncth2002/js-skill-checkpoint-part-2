// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
const longNameUsers = users.reduce((acc, user) => {
    if (user.name.length > 17) {
        acc.push(user.name);
}
return acc;
}, []);
    console.log(longNameUsers);
}

getUsers();

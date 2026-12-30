const info = {
    "name": "Samarthya Raj Ghimire",
    "age": 19,
    "gmail": "ghimiresamarthya1@gmail.com"
}
const address = {
    location: "Ratopul",
    postal: 119112,
}
console.log(info.name);
const merged = Object.assign({}, info, address);
console.log(merged);





let username = prompt("Inserisci lo Username:");

(username === null || username === "") && alert("Canceled");

(username !== null && username !== "" && username !== "Admin") && alert("I don't know you");

(username === "Admin") && (
    password = prompt("Password?"),
    
    (password === null || password === "") && alert("Canceled"),
    (password !== null && password !== "" && password !== "Agnell1no") && alert("Wrong password"),
    (password === "Agnell1no") && alert("Welcome!")
);

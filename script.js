// your JavaScript file
const container = document.querySelector("#container");

/*CREATE NODES*/
const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

const paragraph = document.createElement("p");
paragraph.textContent = "Hey I'm red!";
paragraph.style.color = "red";

const header = document.createElement("h3");
header.textContent = "I'm a blue h3!";
header.style.color = "blue";

const pinkBox = document.createElement("div");
pinkBox.style.backgroundColor = "pink";
pinkBox.style.border = "2px solid black";

const pinkHeader = document.createElement("h1");
pinkHeader.textContent = "I'm a div";


/*BUILD PAGE*/
container.appendChild(content);
container.appendChild(paragraph);
container.appendChild(header);
container.appendChild(pinkBox);
pinkBox.appendChild(pinkHeader);

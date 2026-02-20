let num = 1;
let area = document.getElementById("button-area");

// While loop creates the 10 buttons
while (num <= 10) {
    let b = document.createElement("button");
    b.innerText = num;
    b.className = "btn";
    
    b.onclick = function() {
        let all = document.getElementsByClassName("btn");
        
        // For loop to reset colors
        for (let x = 0; x < all.length; x++) {
            all[x].style.backgroundColor = "white";
        }
        
        b.style.backgroundColor = "lightblue";
        
        let choice = parseInt(b.innerText);
        let status = document.getElementById("msg");
        
        // 5 Levels of Variable Logic
        if (choice <= 2) {
            status.innerText = "That sounds like a really tough day. Hope it gets better.";
        } else if (choice <= 4) {
            status.innerText = "Today was a bit of a struggle. Stay positive!";
        } else if (choice <= 6) {
            status.innerText = "At least it is not too bad. Keep your head up!";
        } else if (choice <= 8) {
            status.innerText = "Today was a pretty good day for you. Happy to hear that.";
        } else {
            status.innerText = "Today was a great day! YAY!!";
        }
    };

    area.appendChild(b);
    num++;
}
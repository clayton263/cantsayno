const noBtn = document.getElementById("noButton");
const yesBtn = document.getElementById("yesButton");
const message = document.getElementById("message");
const buttons = document.getElementById("buttons");
const rulesList = document.getElementById("rulesList");

// CLEAN RULES (no hints)
const rules = [
    {
        text: "Rule 1: Password must start with a capital letter.",
        check: (pw) => pw[0] === pw[0].toUpperCase()
    },
    {
        text: "Rule 2: Include 4 numbers that add up to 34.",
        check: (pw) => {
            const nums = pw.match(/\d/g);
            if (!nums || nums.length < 4) return false;
            let sum = 0;
            nums.forEach(n => sum += Number(n));
            return sum === 34;
        }
    },
    {
        text: "Rule 3: Include a fruit name.",
        check: (pw) => {
            const fruits = ["apple", "banana", "kiwi", "mango", "pear", "orange", "grape"];
            return fruits.some(fruit => pw.toLowerCase().includes(fruit));
        }
    },
    {
        text: "Rule 4: Include the 18th letter of the alphabet.",
        check: (pw) => /r/i.test(pw)
    },
    {
        text: "Rule 5: Include the number of pieces in a chess game.",
        check: (pw) => pw.includes("32")
    },
    {
        text: "Rule 6: Include the name of the 15th King of England.",
        check: (pw) => /(henryiii|henry3|henry)/i.test(pw)
    }
];

let currentRule = 0;

// DISPLAY RULES
function updateRulesDisplay() {
    rulesList.innerHTML = "";
    for (let i = 0; i <= currentRule; i++) {
        const p = document.createElement("p");
        p.textContent = rules[i].text;
        rulesList.appendChild(p);
    }
}

// START GAME
yesBtn.addEventListener("click", () => {
    buttons.style.display = "none";
    message.style.display = "block";
    updateRulesDisplay();
});

// NO BUTTON RUNS AWAY
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 200);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// NO BUTTON CLICKED
noBtn.addEventListener("click", () => {
    buttons.style.display = "none";
    message.style.display = "block";
    rulesList.innerHTML = "<h2>You pressed NO</h2>";
    document.getElementById("passwordInput").style.display = "none";
    document.getElementById("submitPassword").style.display = "none";
});

// SUBMIT PASSWORD
document.getElementById("submitPassword").addEventListener("click", () => {
    const pw = document.getElementById("passwordInput").value;

    // Check ALL rules so far
    for (let i = 0; i <= currentRule; i++) {
        if (!rules[i].check(pw)) {
            document.getElementById("feedback").textContent = "Password does NOT meet all rules!";
            document.getElementById("feedback").style.color = "red";
            return;
        }
    }

    // If correct → add next rule
    currentRule++;

    if (currentRule < rules.length) {
        updateRulesDisplay();
        document.getElementById("feedback").textContent = "Correct! New rule added.";
        document.getElementById("feedback").style.color = "green";
    } else {
        rulesList.innerHTML = "<h2>You completed ALL password challenges!</h2>";
        document.getElementById("passwordInput").style.display = "none";
        document.getElementById("submitPassword").style.display = "none";
        document.getElementById("feedback").textContent = "";
    }
});

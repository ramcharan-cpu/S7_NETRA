
function updateClock() {
    const clock = document.getElementById("clock");

    clock.textContent = new Date().toLocaleTimeString(
        "en-US",
        {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        }
    );
}

updateClock();
setInterval(updateClock, 1000);


// Search rover by ID or zone

function searchRovers() {
    const input = document
        .getElementById("search")
        .value.toLowerCase();

    const rows = document.querySelectorAll(
        "#roverTable tr"
    );

    rows.forEach(function(row) {
        const text = row.textContent.toLowerCase();

        if (text.includes(input)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}


// Dispatch mission button

function dispatchMission() {
    const rover = prompt(
        "Enter Rover ID (Example: R-01):"
    );

    if (rover) {
        alert(
            "Mission request created for " +
            rover.toUpperCase()
        );
    }
}

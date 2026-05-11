const temperatureElement =
    document.getElementById("temperatureValue");

const phValue =
    document.getElementById("phValue");

const systemButton =
    document.getElementById("systemButton");

const logsContainer =
    document.getElementById("logsContainer");

const settingsForm =
    document.getElementById("settingsForm");

const aquariumInput =
    document.getElementById("aquariumInput");

const targetTempInput =
    document.getElementById("targetTempInput");

const dashboardTitle =
    document.getElementById("dashboardTitle");

let temperature = 24;

let systemActive = true;

// TEMPERATURE UPDATE
setInterval(() => {

    temperature =
        Math.floor(Math.random() * 6) + 22;

    temperatureElement.textContent =
        temperature + "°C";

}, 3000);

// PH UPDATE
setInterval(() => {

    const ph =
        (Math.random() * 2 + 6).toFixed(1);

    phValue.textContent = ph;

    phValue.classList.remove(
        "text-blue-400",
        "text-teal-300",
        "text-red-400"
    );

    if (ph < 7) {

        phValue.classList.add(
            "text-blue-400"
        );

    } else if (ph > 8) {

        phValue.classList.add(
            "text-red-400"
        );

    } else {

        phValue.classList.add(
            "text-teal-300"
        );
    }

}, 4000);

// SYSTEM BUTTON
systemButton.addEventListener("click", () => {

    systemActive = !systemActive;

    if (systemActive) {

        systemButton.textContent =
            "System ON";

        systemButton.classList.remove(
            "bg-red-500"
        );

        systemButton.classList.add(
            "bg-emerald-500"
        );

        addLog("System activated");

    } else {

        systemButton.textContent =
            "System OFF";

        systemButton.classList.remove(
            "bg-emerald-500"
        );

        systemButton.classList.add(
            "bg-red-500"
        );

        addLog("System deactivated");
    }
});

// SETTINGS FORM
settingsForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const aquariumName =
        aquariumInput.value.trim();

    const targetTemperature =
        Number(targetTempInput.value);

    // AQUARIUM NAME
    if (aquariumName !== "") {

        dashboardTitle.innerHTML =
            aquariumName.replace(" ", "<br>");

        addLog(
            "Aquarium renamed to: " +
            aquariumName
        );
    }

    // TEMPERATURE VALIDATION
    if (!isNaN(targetTemperature)) {

        if (
            targetTemperature >= 20 &&
            targetTemperature <= 32
        ) {

            addLog(
                "Target temperature set to: " +
                targetTemperature +
                "°C"
            );

        } else {

            addLog(
                "ERROR: Temperature must be between 20°C and 32°C"
            );
        }
    }

    settingsForm.reset();
});

// LOG FUNCTION
function addLog(message) {

    const logItem =
        document.createElement("div");

    logItem.className =
        "bg-slate-700 px-4 py-3 rounded-xl";

    logItem.textContent = message;

    logsContainer.appendChild(logItem);
}
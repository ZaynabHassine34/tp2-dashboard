const graphiqueInscriptions = document.querySelector("#graph-inscriptions");

if (graphiqueInscriptions) {
    new Chart(graphiqueInscriptions, {
        type: "line",
        data: {
            labels: ["Sept.", "Oct.", "Nov.", "Déc."],
            datasets: [{
                label: "Inscriptions",
                data: [32, 45, 28, 19],
                borderColor: "#2563eb",
                backgroundColor: "rgba(37, 99, 235, 0.15)",
                borderWidth: 3,
                fill: true,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

const graphiqueFilieres = document.querySelector("#graph-filieres");

if (graphiqueFilieres) {
    new Chart(graphiqueFilieres, {
        type: "doughnut",
        data: {
            labels: ["DMN", "GIE", "GRS"],
            datasets: [{
                label: "Étudiants",
                data: [45, 50, 29],
                backgroundColor: [
                    "#2563eb",
                    "#16a34a",
                    "#f59e0b"
                ],
                borderWidth: 2
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

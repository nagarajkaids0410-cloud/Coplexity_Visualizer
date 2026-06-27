// Slider
const slider = document.getElementById("slider");
const nValue = document.getElementById("nValue");

// Table Values
const o1 = document.getElementById("o1");
const olog = document.getElementById("olog");
const on = document.getElementById("on");
const onlog = document.getElementById("onlog");
const on2 = document.getElementById("on2");

// Initial Values
let n = parseInt(slider.value);

// Chart.js Configuration
const ctx = document.getElementById("complexityChart").getContext("2d");

const complexityChart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [
            "O(1)",
            "O(log n)",
            "O(n)",
            "O(n log n)",
            "O(n²)"
        ],
        datasets: [{
            label: "Growth of Time Complexities",
            data: [],
            backgroundColor: [
                "#10B981",
                "#3B82F6",
                "#FACC15",
                "#F97316",
                "#EF4444"
            ],
            borderRadius: 10
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: false
            }
        },
        animation: {
            duration: 800
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Function to Update Values
function updateValues() {

    n = parseInt(slider.value);

    nValue.innerHTML = "n = " + n;

    const constant = 1;
    const logarithmic = Math.log2(n);
    const linear = n;
    const nlogn = n * Math.log2(n);
    const quadratic = n * n;

    // Update Table
    o1.innerHTML = constant;
    olog.innerHTML = logarithmic.toFixed(2);
    on.innerHTML = linear;
    onlog.innerHTML = nlogn.toFixed(2);
    on2.innerHTML = quadratic;

    // Update Chart
    complexityChart.data.datasets[0].data = [
        constant,
        logarithmic,
        linear,
        nlogn,
        quadratic
    ];

    complexityChart.update();
}

// Slider Event
slider.addEventListener("input", updateValues);

// Initial Load
updateValues();
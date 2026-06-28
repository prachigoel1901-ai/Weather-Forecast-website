let table = document.getElementById("table");

async function fetchdetails() {

    try {

        let res = await fetch("https://weather-forecast-website-rol3.onrender.com/history");

        let result = await res.json();

        console.log(result);

        result.forEach((item) => {

            let tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${item.city}</td>
                <td>${item.weather}</td>
                <td>${item.temperature}°C</td>
                <td>${item.date}</td>
                <td>${item.time}</td>
            `;

            table.appendChild(tr);

        });

    }
    catch (err) {
        console.log(err);
        alert("Unable to load history.");
    }

}

fetchdetails();
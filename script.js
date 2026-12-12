async function loadActivities() {

    const selectedState =
        document.getElementById("stateSelect").value;

    const keyword =
        document.getElementById("keywordSearch")
        .value
        .toLowerCase()
        .trim();

    const activitiesContainer =
        document.getElementById("activitiesContainer");

    activitiesContainer.innerHTML = "";

    if (selectedState === "") {

        activitiesContainer.innerHTML = `
            <div class="activity-card">
                <h3>Please Select a State</h3>
                <p>Choose a state from the dropdown menu to view available activities.</p>
            </div>
        `;

        return;
    }

    try {

        const response = await fetch("data/activities.json");

        if (!response.ok) {
            throw new Error("Unable to load activities.json");
        }

        const activities = await response.json();

        const filteredActivities = activities.filter(activity => {

            const matchesState =
                activity.state === selectedState;

            const matchesKeyword =
                keyword === "" ||
                activity.activity.toLowerCase().includes(keyword) ||
                activity.location.toLowerCase().includes(keyword) ||
                activity.description.toLowerCase().includes(keyword);

            return matchesState && matchesKeyword;

        });

        if (filteredActivities.length === 0) {

            activitiesContainer.innerHTML = `
                <div class="activity-card">
                    <h3>No Activities Found</h3>
                    <p>No matching activities were found for "${keyword}" in ${selectedState}.</p>
                </div>
            `;

            return;
        }

        filteredActivities.forEach(activity => {

            const activityCard = document.createElement("div");

            activityCard.classList.add("activity-card");

            activityCard.innerHTML = `
                <h3>${activity.activity}</h3>

                <p>
                    <strong>State:</strong>
                    ${activity.state}
                </p>

                <p>
                    <strong>Location:</strong>
                    ${activity.location}
                </p>

                ${activity.date ? `
                    <p>
                        <strong>Date:</strong>
                        ${activity.date}
                    </p>
                ` : ""}

                ${activity.time ? `
                    <p>
                        <strong>Time:</strong>
                        ${activity.time}
                    </p>
                ` : ""}

                <p>
                    ${activity.description}
                </p>
            `;

            activitiesContainer.appendChild(activityCard);

        });

    } catch (error) {

        activitiesContainer.innerHTML = `
            <div class="activity-card">
                <h3>Error Loading Data</h3>
                <p>
                    Unable to load activities. Verify that
                    activities.json is located inside the data folder
                    and that Live Server is running.
                </p>
            </div>
        `;

        console.error("Error:", error);
    }
}


// Scrolling for navigation links

document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

});

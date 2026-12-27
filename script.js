
const internships = [
    {
        title: "Web Development Intern",
        company: "Tech Solutions",
        domain: "Web Development",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹5,000/month",
        description: "Work with HTML, CSS and JavaScript."
    },
    {
        title: "Python Developer Intern",
        company: "Code Academy",
        domain: "Python",
        location: "Remote",
        duration: "2 Months",
        stipend: "₹4,000/month",
        description: "Learn Python programming and development."
    },
    {
        title: "Data Science Intern",
        company: "Data World",
        domain: "Data Science",
        location: "Pune",
        duration: "3 Months",
        stipend: "₹6,000/month",
        description: "Work with data analysis and Python."
    },
    {
        title: "Java Developer Intern",
        company: "SoftTech",
        domain: "Java",
        location: "Mumbai",
        duration: "3 Months",
        stipend: "₹5,000/month",
        description: "Learn Java and object-oriented programming."
    },
    {
        title: "UI/UX Design Intern",
        company: "Creative Studio",
        domain: "UI/UX Design",
        location: "Remote",
        duration: "2 Months",
        stipend: "₹3,000/month",
        description: "Create user-friendly website designs."
    },
    {
        title: "Frontend Developer Intern",
        company: "Digital Hub",
        domain: "Web Development",
        location: "Remote",
        duration: "4 Months",
        stipend: "₹7,000/month",
        description: "Build responsive websites using CSS and JavaScript."
    }
];

// Get HTML elements
const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");
const clearBtn = document.getElementById("clearBtn");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage");
const resultCount = document.getElementById("resultCount");

// Display internship cards
function displayInternships(data) {
    try {
        internshipList.replaceChildren();

        emptyMessage.hidden = data.length !== 0;
        errorMessage.hidden = true;

        resultCount.textContent =
            `Showing ${data.length} internship(s)`;

        data.forEach(internship => {
            const card = document.createElement("article");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = internship.title;

            const company = document.createElement("p");
            company.className = "company";
            company.textContent = internship.company;

            const domain = document.createElement("span");
            domain.className = "domain";
            domain.textContent = internship.domain;

            const description = document.createElement("p");
            description.textContent = internship.description;

            const location = document.createElement("p");
            location.textContent = `Location: ${internship.location}`;

            const duration = document.createElement("p");
            duration.textContent = `Duration: ${internship.duration}`;

            const stipend = document.createElement("p");
            stipend.textContent = `Stipend: ${internship.stipend}`;

            card.append(
                title,
                company,
                domain,
                description,
                location,
                duration,
                stipend
            );

            internshipList.appendChild(card);
        });

    } catch (error) {
        console.error("Display error:", error);
        internshipList.replaceChildren();
        resultCount.textContent = "";
        emptyMessage.hidden = true;
        errorMessage.hidden = false;
    }
}

// Search and filter internships
function filterInternships() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;

    const filteredData = internships.filter(internship => {
        const searchableText = [
            internship.title,
            internship.company,
            internship.domain,
            internship.description,
            internship.location
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        return matchesSearch && matchesDomain;
    });

    displayInternships(filteredData);
}

// Search event
searchInput.addEventListener("input", filterInternships);

// Domain filter event
domainFilter.addEventListener("change", filterInternships);

// Clear filters
clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    domainFilter.value = "all";
    filterInternships();
});

// Display all internships when page loads
displayInternships(internships);

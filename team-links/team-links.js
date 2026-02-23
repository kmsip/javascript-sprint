function createLinks(teams) {

    const existingList = document.getElementById("team-list-nav");

    if (existingList) {
        existingList.remove();
    }

    const ul = document.createElement("ul");
    ul.classList.add("team-links");
    ul.id = "team-list-nav";

    teams.forEach(function (team) {
        let li = document.createElement("li");
        li.style.backgroundColor = team.primary;

        let link = document.createElement("a");
        link.href = team.url;
        link.textContent = team.name;
        link.style.color = team.secondary;

        let span = document.createElement("span");
        span.textContent = "[copy]";

        span.addEventListener("click", function () {
            navigator.clipboard.writeText(team.url);
        });

        li.appendChild(link);
        li.appendChild(span);
        ul.appendChild(li);
    })

    document.body.appendChild(ul);
}
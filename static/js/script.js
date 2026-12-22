const form = document.getElementById("resume-form");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const file = document.getElementById("resume-file").files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    result.classList.add("hidden");
    loading.classList.remove("hidden");

    try {
        const response = await fetch("/upload-resume", {
            method: "POST",
            body: formData
        });
        const data = await response.json();

        if (data.error) {
            alert("Error analyzing resume: " + data.error);
            return;
        }

        const a = data.analysis;
        document.getElementById("r-name").textContent = a.candidate_name;
        document.getElementById("r-score").textContent = a.overall_score;
        document.getElementById("r-summary").textContent = a.summary;

        document.getElementById("r-skills").innerHTML =
            a.key_skills_found.map(s => `<li>${s}</li>`).join("");
        document.getElementById("r-weak").innerHTML =
            a.missing_or_weak_areas.map(s => `<li>${s}</li>`).join("");
        document.getElementById("r-suggestions").innerHTML =
            a.suggestions.map(s => `<li>${s}</li>`).join("");

        result.classList.remove("hidden");
    } catch (err) {
        alert("Something went wrong: " + err);
    } finally {
        loading.classList.add("hidden");
    }
});
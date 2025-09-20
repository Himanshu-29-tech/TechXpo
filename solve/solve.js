const form = document.getElementById('solve-form');
const solutionBox = document.getElementById('solution');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const issue = document.getElementById('issue').value.toLowerCase().trim();
    let solution = 'No solution available. Consult an expert or local agronomist!';

    if (issue.includes('yellow leaves')) {
        solution = 'Solution: Use nitrogen fertilizer or check for pests like aphids.';
    } else if (issue.includes('pests')) {
        solution = 'Solution: Apply neem oil or consult local pest control advice.';
    } else if (issue.includes('dry soil')) {
        solution = 'Solution: Increase irrigation to 20-30L and add organic mulch.';
    } else if (issue.includes('overwatering')) {
        solution = 'Solution: Reduce watering and improve drainage; check soil moisture.';
    }

    solutionBox.textContent = solution;
    form.reset();
});
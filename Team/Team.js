// Simple animation on load
window.onload = () => {
    const members = document.querySelectorAll('.team-member');
    members.forEach((member, index) => {
        setTimeout(() => {
            member.style.opacity = '1';
            member.style.transform = 'translateY(0)';
        }, index * 200); // Staggered entrance
    });
};

// Optional: Add click event for more details
document.querySelectorAll('.team-member').forEach(member => {
    member.addEventListener('click', () => {
        alert(`More about ${member.querySelector('h2').textContent}: Passionate about sustainable tech!`);
    });
});
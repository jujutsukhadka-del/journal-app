// button sound 


window.onload = function() {
    updateDate();      // ← This line calls the function
    loadTodayJournal();
};
function sound(){

    document.getElementById("s").play();
}
function formatDate(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    // Show the date
    function updateDate() {
        const today = new Date();
        const dateElement = document.getElementById("currentDate");
        if (dateElement) {dateElement.textContent = formatDate(today);
        }
        playSound();
    }
    function showdate(){
        document.querySelector('.date').textContent = formatDate(new Date());
    }
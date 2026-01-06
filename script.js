function updateTime() {
    const timeElement = document.getElementById('jam-realtime');
    if(timeElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        timeElement.innerHTML = "Waktu saat ini: " + now.toLocaleDateString('id-ID', options);
    }
}

// Update setiap detik
setInterval(updateTime, 1000);
updateTime();
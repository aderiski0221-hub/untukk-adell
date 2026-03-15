const textElement = document.getElementById('typing-text');
const message = "Terima kasih sudah selalu ada di sisiku. Kamu adalah hal terbaik yang pernah terjadi dalam hidupku. Aku sayang kamu selamanya. terima kasih atas semua yang telah kamu berikan kepadaku and i love you more. ";

let index = 0;

function typeWriter() {
    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        index++;
        // Kecepatan mengetik (dalam milidetik)
        setTimeout(typeWriter, 100);
    }
}

// Memulai fungsi saat halaman dimuat
window.onload = typeWriter;
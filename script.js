// --- AMBIL ELEMEN DOM ---
const starButtons = document.querySelectorAll(".star-btn");
const ratingLabel = document.getElementById("rating-label");
const reviewNote = document.getElementById("review-note");
const btnSubmit = document.getElementById("btn-submit");
const submittedBox = document.getElementById("submitted-box");
const submittedStars = document.getElementById("submitted-stars");
const submittedText = document.getElementById("submitted-text");

// Peta deskripsi label untuk masing-masing nilai rating
const ratingDescriptions = {
    1: "1/5 - Poor (Kurang Memuaskan) 😞",
    2: "2/5 - Fair (Cukup) 😐",
    3: "3/5 - Good (Bagus!) 🙂",
    4: "4/5 - Very Good (Sangat Bagus!) 😄",
    5: "5/5 - Excellent (Luar Biasa!) 🤩"
};

let selectedRating = 0;

// --- 1. FUNGSI MENYOROT BINTANG ---
function highlightStars(count) {
    starButtons.forEach((btn) => {
        const starVal = parseInt(btn.getAttribute("data-value"));
        if (starVal <= count) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    if (count > 0) {
        ratingLabel.textContent = ratingDescriptions[count];
    } else {
        ratingLabel.textContent = "Pilih jumlah bintang ✨";
    }
}

// --- 2. PASANG EVENT HOVER & KLIK PADA SETIAP BINTANG ---
starButtons.forEach((btn) => {
    const starValue = parseInt(btn.getAttribute("data-value"));

    // Pratinjau saat kursor diarahkan (Hover)
    btn.addEventListener("mouseenter", () => {
        highlightStars(starValue);
    });

    // Kembalikan ke rating terpilih saat kursor keluar
    btn.addEventListener("mouseleave", () => {
        highlightStars(selectedRating);
    });

    // Kunci nilai rating saat bintang diklik
    btn.addEventListener("click", () => {
        selectedRating = starValue;
        highlightStars(selectedRating);
        btnSubmit.disabled = false;

        // Picu animasi pantul singkat
        btn.classList.remove("pop");
        void btn.offsetWidth; // Trigger reflow agar animasi dapat diulang
        btn.classList.add("pop");
    });
});

// --- 3. KIRIM PENILAIAN ---
btnSubmit.addEventListener("click", () => {
    if (selectedRating === 0) return;

    const noteText = reviewNote.value.trim();
    submittedStars.textContent = "⭐".repeat(selectedRating);
    submittedText.textContent = noteText ? `"${noteText}"` : `Kamu memberi nilai ${ratingDescriptions[selectedRating]}`;

    submittedBox.classList.remove("hidden");
    reviewNote.value = "";
});

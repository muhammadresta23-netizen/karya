function sendToWA(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let service = document.getElementById("service").value;
    let message = document.getElementById("message").value;

    let text = `Halo, saya ${name}%0A
No WA: ${phone}%0A
Layanan: ${service}%0A
Pesan: ${message}`;

    let url = `https://wa.me/628xxxxxxxxxx?text=${text}`;

    window.open(url, "_blank");
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
    const question = faq.querySelector('.faq-question');
    const answer = faq.querySelector('.faq-answer');
    const icon = faq.querySelector('.faq-icon');

    question.addEventListener('click', () => {
        if(faq.classList.contains('active')) {
            // Tutup jawaban
            answer.style.height = '0';
            answer.style.paddingTop = '0';
            answer.style.paddingBottom = '0';
            faq.classList.remove('active');
        } else {
            // Buka jawaban
            answer.style.height = answer.scrollHeight + 'px';
            answer.style.paddingTop = '0px';
            answer.style.paddingBottom = '0px';
            faq.classList.add('active');
        }
    });
});


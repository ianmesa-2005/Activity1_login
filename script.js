document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('userInfoForm');
    const modal = new bootstrap.Modal(document.getElementById('confirmationModal'));
    const modalDetails = document.getElementById('modalDetails');
    const confirmSubmitBtn = document.getElementById('confirmSubmit');

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopPropagation();

        if (form.checkValidity()) {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const gender = document.getElementById('gender').value;
            const contact = document.getElementById('contact').value;
            const username = document.getElementById('username').value;

            modalDetails.innerHTML = `
                <p><strong>Full Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Gender:</strong> ${gender}</p>
                <p><strong>Contact Number:</strong> ${contact}</p>
                <p><strong>Username:</strong> ${username}</p>
            `;

            modal.show();
        }

        form.classList.add('was-validated');
    });

    confirmSubmitBtn.addEventListener('click', function () {
        // In a real application, you would send the form data to the server here.
        // For this example, we'll just log it to the console and show an alert.
        console.log('Form submitted successfully!');
        alert('Your information has been submitted successfully!');
        modal.hide();
        form.reset();
        form.classList.remove('was-validated');
    });
});

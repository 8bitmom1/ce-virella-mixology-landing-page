document.addEventListener('DOMContentLoaded', () => {
    // --- Translation Data ---
    const translations = {
        en: {
            formTitle: "Inquire Now",
            formSubtitle: "Elevate your event with a customized bar experience.",
            labelFullName: "Full Name",
            phFullName: "Enter your full name",
            labelEmail: "Email",
            phEmail: "Enter your email address",
            labelPhone: "Phone number",
            phPhone: "E.g. 541 444 0755",
            labelEventDate: "Event Date",
            labelAddress: "Address",
            phAddress: "E.g. 742 Evergreen Terrace, Springfield",
            labelEventType: "Type of Event?",
            selEventType: "Select event type",
            optBabyshower: "Babyshower",
            optBirthday: "Birthday Celebration",
            optBrand: "Brand Activation",
            optCorporate: "Corporate",
            optFamily: "Family",
            optWedding: "Wedding",
            optOther: "Other",
            labelGuestCount: "How many guests are you expecting?",
            phGuestCount: "E.g. 50",
            labelBarExp: "Type of bar experience?",
            selBarExp: "Select experience",
            optBartender: "Bartender only",
            optClassic: "Classic Pour (mixers & basic well drinks NO SPECIALTY COCKTAILS)",
            optParty: "Party Starter (2 specialty cocktails)",
            optUltimate: "Ultimate Pour (3 Specialty cocktails)",
            optCustom: "Customizable package",
            labelMobileBar: "Will you need one of our portable mobile bars?",
            selMobileBar: "Select an option",
            optYes: "Yes",
            optNo: "No",
            optUnsure: "I'm not sure yet",
            labelBudget: "What is your budget?",
            btnSubmit: "SEND INQUIRY",
            btnSending: "SENDING...",
            btnSent: "SENT SUCCESSFULLY"
        },
        es: {
            formTitle: "Solicitar Información",
            formSubtitle: "Eleve su evento con una experiencia de barra personalizada.",
            labelFullName: "Nombre Completo",
            phFullName: "Ingrese su nombre completo",
            labelEmail: "Correo Electrónico",
            phEmail: "Ingrese su correo electrónico",
            labelPhone: "Número de Teléfono",
            phPhone: "Ej. 541 444 0755",
            labelEventDate: "Fecha del Evento",
            labelAddress: "Dirección",
            phAddress: "Ej. 742 Evergreen Terrace, Springfield",
            labelEventType: "¿Tipo de Evento?",
            selEventType: "Seleccione el tipo de evento",
            optBabyshower: "Baby Shower",
            optBirthday: "Celebración de Cumpleaños",
            optBrand: "Activación de Marca",
            optCorporate: "Corporativo",
            optFamily: "Familiar",
            optWedding: "Boda",
            optOther: "Otro",
            labelGuestCount: "¿Cuántos invitados espera?",
            phGuestCount: "Ej. 50",
            labelBarExp: "¿Tipo de experiencia de barra?",
            selBarExp: "Seleccione la experiencia",
            optBartender: "Solo Bartender",
            optClassic: "Classic Pour (mezcladores y bebidas básicas, SIN CÓCTELES ESPECIALES)",
            optParty: "Party Starter (2 cócteles especiales)",
            optUltimate: "Ultimate Pour (3 cócteles especiales)",
            optCustom: "Paquete Personalizable",
            labelMobileBar: "¿Necesitará una de nuestras barras móviles portátiles?",
            selMobileBar: "Seleccione una opción",
            optYes: "Sí",
            optNo: "No",
            optUnsure: "Aún no estoy seguro",
            labelBudget: "¿Cuál es su presupuesto?",
            btnSubmit: "ENVIAR SOLICITUD",
            btnSending: "ENVIANDO...",
            btnSent: "ENVIADO CON ÉXITO"
        }
    };

    let currentLang = 'en';

    const form = document.getElementById('inquiry-form');
    const submitBtn = document.getElementById('submitBtn');

    // 1. Basic Form Validation Feedback
    // Enhances native HTML5 validation with custom UI feedback if desired later.
    // For now, relies on native browser validation but adds a submitting state.

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default submission since backend isn't set yet.

        if (form.checkValidity()) {
            // Form is valid - simulate submission state

            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = `<span class="btn-text" data-i18n="btnSending">${translations[currentLang].btnSending}</span>`;
            submitBtn.style.opacity = '0.7';
            submitBtn.disabled = true;

            const formData = new FormData(form);

            fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    submitBtn.innerHTML = `<span class="btn-text" data-i18n="btnSent">${translations[currentLang].btnSent}</span>`;
                    submitBtn.style.backgroundColor = '#4caf50'; // Success green
                    submitBtn.style.color = '#ffffff';
                    submitBtn.style.opacity = '1';

                    // Reset form
                    form.reset();
                    // trigger change event to reset select color
                    selects.forEach(s => s.dispatchEvent(new Event('change')));

                    // Reset button after 3 seconds
                    setTimeout(() => {
                        submitBtn.innerHTML = `<span class="btn-text" data-i18n="btnSubmit">${translations[currentLang].btnSubmit}</span>`;
                        submitBtn.style.backgroundColor = ''; // Revert to CSS default
                        submitBtn.disabled = false;
                    }, 3000);
                } else {
                    response.json().then(data => {
                        if (Object.hasOwn(data, 'errors')) {
                            alert(data["errors"].map(error => error["message"]).join(", "));
                        } else {
                            alert("Oops! There was a problem submitting your form");
                        }
                    })
                }
            }).catch(error => {
                alert("Oops! There was a problem submitting your form");
            }).finally(() => {
                // Ensure button is re-enabled if there's an error (unless success logic handled it)
                if (submitBtn.style.backgroundColor !== 'rgb(76, 175, 80)') {
                    submitBtn.innerHTML = `<span class="btn-text" data-i18n="btnSubmit">${translations[currentLang].btnSubmit}</span>`;
                    submitBtn.style.opacity = '1';
                    submitBtn.disabled = false;
                }
            });

        } else {
            // Form is invalid (browser will show native tooltips due to required attr)
            // We can add custom shake animation here if needed
        }
    });

    // --- Language Toggle Logic ---
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'es' : 'en';
        langToggle.textContent = currentLang === 'en' ? 'ES' : 'EN';

        // Update all elements with data-i18n tag
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const attr = el.getAttribute('data-i18n-attr');
            if (translations[currentLang][key]) {
                if (attr) {
                    el.setAttribute(attr, translations[currentLang][key]);
                } else {
                    el.textContent = translations[currentLang][key];
                }
            }
        });
    });

    // 2. Placeholder color fix for select elements
    // Ensures 'Select...' options look like placeholders
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        // Initial state
        if (select.value === "") {
            select.style.color = '#a0a0a0';
        }

        // On change
        select.addEventListener('change', function () {
            if (this.value !== "") {
                this.style.color = 'var(--text-main)';
            } else {
                this.style.color = '#a0a0a0';
            }
        });
    });

    // 3. Set Minimum Date on Date Picker to Today
    const dateInput = document.getElementById('eventDate');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0!
        let dd = today.getDate();

        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;

        const formattedToday = yyyy + '-' + mm + '-' + dd;
        dateInput.setAttribute('min', formattedToday);
    }
});

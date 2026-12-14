 const form = document.getElementById("booking-form");
        const steps = document.querySelectorAll(".form-step");

        const nextButton = document.getElementById("next-button");
        const backButton = document.getElementById("back-button");
        const submitButton = document.getElementById("submit-button");

        const progressBar = document.getElementById("progress-bar");
        const stepLabel = document.getElementById("step-label");
        const progressPercent = document.getElementById("progress-percent");

        let currentStep = 1;

        function showStep(step) {

            steps.forEach(section => {
                section.classList.remove("active");
            });

            document.querySelector(
                `.form-step[data-step="${step}"]`
            ).classList.add("active");

            currentStep = step;

            const percentage = (step / 4) * 100;

            progressBar.style.width = percentage + "%";

            stepLabel.textContent =
                `ETAPA ${String(step).padStart(2, "0")} DE 04`;

            progressPercent.textContent = percentage + "%";

            backButton.hidden = step === 1;
            nextButton.hidden = step === 4;
            submitButton.hidden = step !== 4;

        }

        function validateStep() {

            const currentSection = document.querySelector(
                `.form-step[data-step="${currentStep}"]`
            );

            const fields = currentSection.querySelectorAll(
                "input[required], textarea[required]"
            );

            for (const field of fields) {

                if (!field.checkValidity()) {
                    field.reportValidity();
                    return false;
                }

            }

            return true;

        }

        function updateSummary() {

            const service = document.querySelector(
                'input[name="service"]:checked'
            );

            const professional =
                service && ["Corte", "Mechas"].includes(service.value)
                ? "Ronaldo"
                : "Karina";

            const date = document.getElementById("date").value;

            document.getElementById("summary-service").textContent =
                service ? service.value : "-";

            document.getElementById("summary-professional").textContent =
                professional;

            document.getElementById("summary-date").textContent =
                date ? date.split("-").reverse().join("/") : "-";

            document.getElementById("summary-time").textContent =
                document.getElementById("time").value || "-";

            document.getElementById("summary-name").textContent =
                document.getElementById("name").value;

            document.getElementById("summary-whatsapp").textContent =
                document.getElementById("whatsapp").value;

        }

        nextButton.addEventListener("click", () => {

            if (!validateStep()) return;

            if (currentStep < 4) {

                if (currentStep === 3) {
                    updateSummary();
                }

                showStep(currentStep + 1);

            }

        });

        backButton.addEventListener("click", () => {

            if (currentStep > 1) {
                showStep(currentStep - 1);
            }

        });

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!validateStep()) return;

            alert(  
                "Interface pronta! Na próxima etapa, conectaremos este formulário ao PHP e MySQL."
            );

        });
const API_BASE = "http://localhost:3000";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");
  const submitBtn = document.getElementById("submit-btn");
  const viewListBtn = document.getElementById("view-list-btn");
  const statusDiv = document.getElementById("status");
  const resultPre = document.getElementById("result");

  let isSubmitting = false;

  function setStatus(message, isError = false) {
    statusDiv.textContent = message;
    statusDiv.style.color = isError ? "red" : "green";
  }

  function getFormData() {
    const formData = new FormData(form);
    return {
      name: formData.get("name")?.trim(),
      email: formData.get("email")?.trim(),
      password: formData.get("password")?.trim(),
      phone: formData.get("phone")?.trim(),
    };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    const data = getFormData();

    isSubmitting = true;
    submitBtn.disabled = true;
    setStatus("Loading...", false);

    try {
      const res = await fetch(`${API_BASE}/api/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        const errorText =
          body && body.errors
            ? body.errors.join(", ")
            : body.error || "Signup failed";
        setStatus(errorText, true);
        resultPre.textContent = JSON.stringify(body, null, 2);
        return;
      }

      setStatus("Signup successful", false);
      resultPre.textContent = JSON.stringify(body, null, 2);

      // Optional: clear form on success
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("Network or server error", true);
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
    }
  });

  viewListBtn.addEventListener("click", async () => {
    setStatus("Loading list...", false);

    try {
      const res = await fetch(`${API_BASE}/api/signup`);
      const body = await res.json();

      if (!res.ok) {
        const errorText = body.error || "Failed to load list";
        setStatus(errorText, true);
        resultPre.textContent = JSON.stringify(body, null, 2);
        return;
      }

      setStatus(`Loaded ${body.total} registrations`, false);
      resultPre.textContent = JSON.stringify(body, null, 2);
    } catch (err) {
      console.error(err);
      setStatus("Network or server error", true);
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const path = (location.pathname || "").toLowerCase();
  const isIndex = path.endsWith("index.html") || path.endsWith("/");
  const isLander = path.endsWith("lander.html");
  if (!isIndex && !isLander) return;

  // Prevent double rendering
  if (document.querySelector(".modal-backdrop")) return;

  setTimeout(() => {
  // Create popup
  const bd = document.createElement("div");
  bd.className = "modal-backdrop cookie-modal-backdrop";
  bd.classList.add("cookie-modal-backdrop--betfinal");
  bd.innerHTML = `
    <div class="cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
      <button class="cookie-modal-close" id="gn-dismiss" type="button" aria-label="Close">×</button>
      <div class="cookie-brand" aria-label="Bovada">BOVADA</div>
      <div class="cookie-modal-content">
        <h2 id="cookie-title">We use Cookies</h2>
        <p>We use cookies to enhance your browsing experience. By clicking <strong>Accept</strong>, you agree to our use of cookies.</p>
        <div class="cookie-modal-actions">
          <button class="cookie-button cookie-button-accept" id="gn-yes" type="button">Accept cookies</button>
          <button class="cookie-button cookie-button-decline" id="gn-close" type="button">Decline cookies</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(bd);
  bd.style.display = "flex";

  const close = () => {
    bd.style.display = "none";
    bd.remove();
  };

  /**
   * LANDER LOGIC (Redirect on both buttons)
   */
  const landerRedirect = "https://dailyverse.online";

  document.getElementById("gn-yes").addEventListener("click", () => {
    window.location.href = landerRedirect;
  });

  document.getElementById("gn-close").addEventListener("click", () => {
    window.location.href = landerRedirect;
  });
  document.getElementById("gn-dismiss").addEventListener("click", () => {
    document.getElementById("gn-close").click();
  });
  },   300);//Delay to avoid flash of content
});

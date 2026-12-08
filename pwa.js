(() => {
  "use strict";
  const button = document.getElementById("installAppBtn");
  let installPrompt = null;
  const isInstalled = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const setInstalled = () => {
    if (!button) return;
    button.textContent = "App installed";
    button.disabled = true;
    button.setAttribute("aria-label", "Academy is installed");
  };
  if (isInstalled()) setInstalled();
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    if (button) button.textContent = "Install app";
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    setInstalled();
  });
  if (button) {
    button.addEventListener("click", async () => {
      if (installPrompt) {
        installPrompt.prompt();
        await installPrompt.userChoice;
        installPrompt = null;
        return;
      }
      if (isInstalled()) return setInstalled();
      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const instructions = isIOS
        ? "لتثبيت الأكاديمية على iPhone أو iPad: اضغط مشاركة Share في Safari، ثم Add to Home Screen (إضافة إلى الشاشة الرئيسية)."
        : "لتثبيت الأكاديمية: افتح قائمة المتصفح ⋮ ثم اختر Install app أو Add to Home screen. إذا لم يظهر الخيار، افتح الموقع عبر Chrome أو Edge بعد نشره على HTTPS.";
      window.alert(instructions);
    });
  }
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js").catch(error => console.warn("Academy offline setup unavailable:", error));
    });
  }
})();
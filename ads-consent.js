(function () {
  "use strict";
  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
  window.googlefc.callbackQueue.push({
    CONSENT_API_READY: function () {
      var footer = document.querySelector("footer, [role='contentinfo']");
      if (!footer || document.getElementById("ads-privacy-settings")) return;
      var button = document.createElement("button");
      button.type = "button";
      button.id = "ads-privacy-settings";
      button.textContent = "Privacy and cookie settings";
      button.addEventListener("click", function () {
        if (typeof window.googlefc.showRevocationMessage === "function") window.googlefc.showRevocationMessage();
      });
      var paragraph = document.createElement("p");
      paragraph.appendChild(button);
      footer.appendChild(paragraph);
    }
  });
}());

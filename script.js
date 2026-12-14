document.addEventListener("DOMContentLoaded", function () {
  const data = window.websiteData || {};
  const shopName = data.shopName || "HPRUSAKPKU";
  const whatsapp = String(data.whatsapp || "").replace(/\D/g, "");
  const priceList = document.getElementById("price-list");
  const searchInput = document.getElementById("search-input");
  const emptyState = document.getElementById("empty-state");

  document.title = shopName + " | Daftar Harga Scrap IC";
  document.getElementById("shop-name").textContent = shopName;
  document.getElementById("footer-shop-name").textContent = shopName;
  document.getElementById("last-updated").textContent = data.lastUpdated || "Belum ditentukan";
  document.getElementById("year").textContent = new Date().getFullYear();

  const message = encodeURIComponent("Halo " + shopName + ", saya ingin bertanya tentang harga scrap IC.");
  const waUrl = whatsapp ? "https://wa.me/" + whatsapp + "?text=" + message : "#";
  ["header-wa", "hero-wa", "contact-wa", "floating-wa", "popup-wa"].forEach(function (id) {
    const link = document.getElementById(id);
    link.href = waUrl;
    if (!whatsapp) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Nomor WhatsApp belum diatur. Silakan isi nomor pada file data.js.");
      });
    }
  });

  function renderPrices(keyword) {
    const term = (keyword || "").trim().toLowerCase();
    priceList.innerHTML = "";
    let totalShown = 0;

    (data.categories || []).forEach(function (category) {
      const matchingItems = (category.items || []).filter(function (item) {
        return (category.name + " " + item.name + " " + item.price).toLowerCase().includes(term);
      });
      if (matchingItems.length === 0) return;

      totalShown += matchingItems.length;
      const card = document.createElement("section");
      card.className = "category-card";

      const heading = document.createElement("div");
      heading.className = "category-title";

      const title = document.createElement("h3");
      title.textContent = category.name;

      const count = document.createElement("span");
      count.className = "category-count";
      count.textContent = matchingItems.length + " ITEM";

      heading.appendChild(title);
      heading.appendChild(count);
      card.appendChild(heading);

      matchingItems.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "price-item";

        const name = document.createElement("span");
        name.className = "item-name";
        name.textContent = item.name;

        const price = document.createElement("span");
        price.className = "item-price";
        price.textContent = (data.currencyLabel || "") + item.price;

        row.appendChild(name);
        row.appendChild(price);
        card.appendChild(row);
      });

      priceList.appendChild(card);
    });

    emptyState.hidden = totalShown !== 0;
  }

  searchInput.addEventListener("input", function () {
    renderPrices(searchInput.value);
  });

  document.getElementById("reset-search").addEventListener("click", function () {
    searchInput.value = "";
    renderPrices("");
    searchInput.focus();
  });

  renderPrices("");

  // Popup WhatsApp muncul 5 detik setelah halaman dibuka, satu kali per tab sesi.
  const popup = document.getElementById("wa-popup");
  function closePopup() {
    popup.hidden = true;
  }
  document.getElementById("popup-close").addEventListener("click", closePopup);
  document.getElementById("popup-later").addEventListener("click", closePopup);
  popup.addEventListener("click", function (event) {
    if (event.target === popup) closePopup();
  });

  try {
    if (!sessionStorage.getItem("hprusakpkuPopupShown")) {
      window.setTimeout(function () {
        popup.hidden = false;
        sessionStorage.setItem("hprusakpkuPopupShown", "yes");
      }, 5000);
    }
  } catch (error) {
    window.setTimeout(function () { popup.hidden = false; }, 5000);
  }
});

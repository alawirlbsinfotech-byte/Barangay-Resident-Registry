// Main UI state controller, sidebar navigation, summary counters, and event wiring

(function () {
  let residents = [...INITIAL_RESIDENTS];
  let nextSequence = residents.length + 1;
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("ui-toast");
    if (!toast) return;

    toast.textContent = message;
    toast.hidden = false;

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function updateSummaryCards() {
    const uniqueHouseholds = new Set(
      residents.map((r) => r.householdId).filter((hh) => Boolean(hh))
    );
    const seniorsCount = residents.filter((r) => r.specialTag === "Senior Citizen").length;
    const specialCount = residents.filter(
      (r) => r.specialTag === "PWD" || r.specialTag === "Solo Parent"
    ).length;

    document.getElementById("stat-total-residents").textContent = residents.length;
    document.getElementById("stat-total-households").textContent = uniqueHouseholds.size;
    document.getElementById("stat-seniors").textContent = seniorsCount;
    document.getElementById("stat-special-sectors").textContent = specialCount;
  }

  function refreshAllViews() {
    updateSummaryCards();
    renderResidentTable(residents, tableHandlers);
    renderHouseholdsView(residents);
  }

  function generateResidentId() {
    const num = String(nextSequence++).padStart(3, "0");
    return `RES-2026-${num}`;
  }

  const modalController = initModals({
    onCreate(payload) {
      const newResident = {
        id: generateResidentId(),
        ...payload
      };
      residents.unshift(newResident);
      refreshAllViews();
      showToast(`Added ${newResident.firstName} ${newResident.lastName} (${newResident.id}) to UI list.`);
    },
    onSaveEdit(id, payload) {
      residents = residents.map((r) => (r.id === id ? { ...r, ...payload } : r));
      refreshAllViews();
      showToast(`Updated resident record ${id}.`);
    },
    onRequestEdit(id) {
      const found = residents.find((r) => r.id === id);
      if (found) modalController.openEditModal(found);
    },
    onRequestDelete(id) {
      const found = residents.find((r) => r.id === id);
      if (found) modalController.openDeleteDialog(found);
    },
    onConfirmDelete(id) {
      const found = residents.find((r) => r.id === id);
      residents = residents.filter((r) => r.id !== id);
      refreshAllViews();
      if (found) {
        showToast(`Removed ${found.firstName} ${found.lastName} from mock UI records.`);
      }
    }
  });

  const tableHandlers = {
    onView(id) {
      const found = residents.find((r) => r.id === id);
      if (found) modalController.openProfileDrawer(found, residents);
    },
    onEdit(id) {
      const found = residents.find((r) => r.id === id);
      if (found) modalController.openEditModal(found);
    },
    onDelete(id) {
      const found = residents.find((r) => r.id === id);
      if (found) modalController.openDeleteDialog(found);
    }
  };

  // Sidebar view switching (Residents vs. Households)
  function initNavigation() {
    const navButtons = document.querySelectorAll(".nav-item[data-view]");
    const views = document.querySelectorAll(".view-section");
    const pageTitle = document.getElementById("page-title");
    const pageSubtitle = document.getElementById("page-subtitle");

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetViewId = btn.getAttribute("data-view");

        navButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        views.forEach((view) => {
          view.hidden = view.id !== targetViewId;
        });

        if (targetViewId === "households-view") {
          pageTitle.textContent = "Household Groups (FR7)";
          pageSubtitle.textContent = "Browse sample residents organized by Household ID and Purok.";
        } else {
          pageTitle.textContent = "Resident & Household Registry";
          pageSubtitle.textContent = "Islamic Center Compound | Resident Directory";
        }
      });
    });
  }

  // Search & filter listeners (FR2)
  function initFilters() {
    const searchInput = document.getElementById("search-input");
    const purokFilter = document.getElementById("purok-filter");
    const sectorFilter = document.getElementById("sector-filter");
    const resetBtn = document.getElementById("reset-filters-btn");

    searchInput.addEventListener("input", () => renderResidentTable(residents, tableHandlers));
    purokFilter.addEventListener("change", () => renderResidentTable(residents, tableHandlers));
    sectorFilter.addEventListener("change", () => renderResidentTable(residents, tableHandlers));

    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      purokFilter.value = "ALL";
      sectorFilter.value = "ALL";
      renderResidentTable(residents, tableHandlers);
    });
  }

  initNavigation();
  initFilters();
  refreshAllViews();
})();
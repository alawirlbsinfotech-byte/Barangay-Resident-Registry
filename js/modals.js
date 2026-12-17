// Handles Register Form (FR3), Profile Drawer (FR4), Edit Form (FR5), and Delete Dialog (FR6)

function initModals(callbacks) {
  const formModal = document.getElementById("resident-form-modal");
  const formTitle = document.getElementById("form-modal-title");
  const residentForm = document.getElementById("resident-form");
  const editIdInput = document.getElementById("edit-resident-id");

  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const ageInput = document.getElementById("resident-age");
  const sexInput = document.getElementById("resident-sex");
  const purokInput = document.getElementById("resident-purok");
  const householdCodeInput = document.getElementById("household-code");
  const householdRoleInput = document.getElementById("household-role");
  const specialTagInput = document.getElementById("special-tag");
  const addressInput = document.getElementById("resident-address");

  const profileDrawer = document.getElementById("profile-drawer");
  const profileIdBadge = document.getElementById("profile-id-badge");
  const profileFullName = document.getElementById("profile-full-name");
  const profileDetailsContent = document.getElementById("profile-details-content");
  const profileEditBtn = document.getElementById("profile-edit-btn");
  const profileDeleteBtn = document.getElementById("profile-delete-btn");

  const deleteModal = document.getElementById("delete-confirm-modal");
  const deleteTargetName = document.getElementById("delete-target-name");
  const deleteTargetId = document.getElementById("delete-target-id");
  const confirmDeleteBtn = document.getElementById("confirm-delete-btn");

  let activeProfileId = null;
  let pendingDeleteId = null;

  function openRegisterModal() {
    residentForm.reset();
    editIdInput.value = "";
    formTitle.textContent = "Register New Resident";
    formModal.hidden = false;
    firstNameInput.focus();
  }

  function openEditModal(resident) {
    closeProfileDrawer();
    residentForm.reset();
    editIdInput.value = resident.id;
    formTitle.textContent = `Edit Resident (${resident.id})`;

    firstNameInput.value = resident.firstName;
    lastNameInput.value = resident.lastName;
    ageInput.value = resident.age;
    sexInput.value = resident.sex;
    purokInput.value = resident.purok;
    householdCodeInput.value = resident.householdId;
    householdRoleInput.value = resident.householdRole;
    specialTagInput.value = resident.specialTag;
    addressInput.value = resident.address || "";

    formModal.hidden = false;
    firstNameInput.focus();
  }

  function closeFormModal() {
    formModal.hidden = true;
    residentForm.reset();
    editIdInput.value = "";
  }

  function openProfileDrawer(resident, allResidents) {
    activeProfileId = resident.id;
    profileIdBadge.textContent = resident.id;
    profileFullName.textContent = `${resident.firstName} ${resident.lastName}`;

    const householdMates = allResidents.filter(
      (r) => r.householdId === resident.householdId && r.id !== resident.id
    );
    const matesText =
      householdMates.length > 0
        ? householdMates.map((m) => `${m.firstName} ${m.lastName} (${m.householdRole})`).join(", ")
        : "No other listed members in mock data";

    profileDetailsContent.innerHTML = `
      <div class="profile-row"><span>Age / Sex</span><strong>${resident.age} • ${resident.sex}</strong></div>
      <div class="profile-row"><span>Purok</span><strong>${resident.purok}</strong></div>
      <div class="profile-row"><span>Household ID</span><strong>${resident.householdId} (${resident.householdRole})</strong></div>
      <div class="profile-row"><span>Special Tag</span><strong>${resident.specialTag}</strong></div>
      <div class="profile-row"><span>Address</span><strong>${resident.address || "Not specified"}</strong></div>
      <div class="profile-row"><span>Other Household Members</span><strong>${matesText}</strong></div>
    `;

    profileDrawer.hidden = false;
  }

  function closeProfileDrawer() {
    profileDrawer.hidden = true;
    activeProfileId = null;
  }

  function openDeleteDialog(resident) {
    pendingDeleteId = resident.id;
    deleteTargetName.textContent = `${resident.firstName} ${resident.lastName}`;
    deleteTargetId.textContent = resident.id;
    deleteModal.hidden = false;
  }

  function closeDeleteDialog() {
    deleteModal.hidden = true;
    pendingDeleteId = null;
  }

  // Form submit handler (FR3 & FR5)
  residentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const payload = {
      firstName: firstNameInput.value.trim(),
      lastName: lastNameInput.value.trim(),
      age: Number(ageInput.value),
      sex: sexInput.value,
      purok: purokInput.value,
      householdId: householdCodeInput.value.trim().toUpperCase(),
      householdRole: householdRoleInput.value,
      specialTag: specialTagInput.value,
      address: addressInput.value.trim()
    };

    if (!payload.firstName || !payload.lastName || !payload.householdId) return;

    const existingId = editIdInput.value;
    if (existingId) {
      callbacks.onSaveEdit(existingId, payload);
    } else {
      callbacks.onCreate(payload);
    }

    closeFormModal();
  });

  // Register & form close buttons
  document.getElementById("open-register-btn").addEventListener("click", openRegisterModal);
  document.getElementById("close-form-modal").addEventListener("click", closeFormModal);
  document.getElementById("cancel-form-btn").addEventListener("click", closeFormModal);

  // Profile drawer buttons
  document.getElementById("close-profile-drawer").addEventListener("click", closeProfileDrawer);
  profileEditBtn.addEventListener("click", () => {
    if (activeProfileId) callbacks.onRequestEdit(activeProfileId);
  });
  profileDeleteBtn.addEventListener("click", () => {
    if (activeProfileId) {
      const idToDelete = activeProfileId;
      closeProfileDrawer();
      callbacks.onRequestDelete(idToDelete);
    }
  });

  // Delete confirmation buttons (FR6)
  document.getElementById("close-delete-modal").addEventListener("click", closeDeleteDialog);
  document.getElementById("cancel-delete-btn").addEventListener("click", closeDeleteDialog);
  confirmDeleteBtn.addEventListener("click", () => {
    if (pendingDeleteId) {
      callbacks.onConfirmDelete(pendingDeleteId);
      closeDeleteDialog();
    }
  });

  return {
    openRegisterModal,
    openEditModal,
    openProfileDrawer,
    openDeleteDialog
  };
}
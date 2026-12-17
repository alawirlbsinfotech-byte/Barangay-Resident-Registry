// Renders Resident Registry Table (FR1), Search & Filters (FR2), and Households View (FR7)

function getTagBadgeClass(tag) {
  switch (tag) {
    case "Voter":
      return "tag-badge tag-voter";
    case "Senior Citizen":
      return "tag-badge tag-senior";
    case "PWD":
      return "tag-badge tag-pwd";
    case "Solo Parent":
      return "tag-badge tag-solo";
    default:
      return "tag-badge";
  }
}

function getFilteredResidents(residents) {
  const searchInput = document.getElementById("search-input");
  const purokFilter = document.getElementById("purok-filter");
  const sectorFilter = document.getElementById("sector-filter");

  const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
  const selectedPurok = purokFilter ? purokFilter.value : "ALL";
  const selectedSector = sectorFilter ? sectorFilter.value : "ALL";

  return residents.filter((resident) => {
    const fullName = `${resident.firstName} ${resident.lastName}`.toLowerCase();
    const matchesSearch =
      !query ||
      fullName.includes(query) ||
      resident.id.toLowerCase().includes(query) ||
      resident.householdId.toLowerCase().includes(query);

    const matchesPurok = selectedPurok === "ALL" || resident.purok === selectedPurok;
    const matchesSector = selectedSector === "ALL" || resident.specialTag === selectedSector;

    return matchesSearch && matchesPurok && matchesSector;
  });
}

function renderResidentTable(residents, handlers) {
  const tbody = document.getElementById("resident-tbody");
  const emptyState = document.getElementById("empty-residents-state");
  const countLabel = document.getElementById("result-count-label");

  if (!tbody) return;

  const filtered = getFilteredResidents(residents);
  tbody.innerHTML = "";

  if (countLabel) {
    countLabel.textContent = `Showing ${filtered.length} of ${residents.length} sample resident record(s)`;
  }

  if (filtered.length === 0) {
    if (emptyState) emptyState.hidden = false;
    return;
  }

  if (emptyState) emptyState.hidden = true;

  filtered.forEach((resident) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td><span class="resident-id-code">${resident.id}</span></td>
      <td>
        <span class="resident-name-cell">${resident.firstName} ${resident.lastName}</span>
      </td>
      <td>${resident.age} • ${resident.sex}</td>
      <td>${resident.purok}</td>
      <td>
        <strong>${resident.householdId}</strong>
        <span class="household-sub">${resident.householdRole}</span>
      </td>
      <td><span class="${getTagBadgeClass(resident.specialTag)}">${resident.specialTag}</span></td>
      <td class="td-actions">
        <div class="action-group">
          <button type="button" class="btn-action" data-action="view" data-id="${resident.id}">View</button>
          <button type="button" class="btn-action" data-action="edit" data-id="${resident.id}">Edit</button>
          <button type="button" class="btn-action btn-action-delete" data-action="delete" data-id="${resident.id}">Delete</button>
        </div>
      </td>
    `;

    tr.querySelector('[data-action="view"]').addEventListener("click", () => handlers.onView(resident.id));
    tr.querySelector('[data-action="edit"]').addEventListener("click", () => handlers.onEdit(resident.id));
    tr.querySelector('[data-action="delete"]').addEventListener("click", () => handlers.onDelete(resident.id));

    tbody.appendChild(tr);
  });
}

function renderHouseholdsView(residents) {
  const container = document.getElementById("household-list");
  if (!container) return;

  const groupsMap = new Map();

  residents.forEach((resident) => {
    const hhId = resident.householdId || "UNASSIGNED";
    if (!groupsMap.has(hhId)) {
      groupsMap.set(hhId, {
        householdId: hhId,
        purok: resident.purok,
        address: resident.address || "No street address provided",
        members: []
      });
    }
    groupsMap.get(hhId).members.push(resident);
  });

  container.innerHTML = "";

  if (groupsMap.size === 0) {
    container.innerHTML = `<p class="empty-state">No households available in the current mock records.</p>`;
    return;
  }

  groupsMap.forEach((group) => {
    const headMember =
      group.members.find((m) => m.householdRole === "Head") || group.members[0];
    const headName = headMember ? `${headMember.firstName} ${headMember.lastName}` : "Not specified";

    const memberItemsHtml = group.members
      .map(
        (m) => `
          <li>
            <span>${m.firstName} ${m.lastName} (${m.age})</span>
            <span class="member-role">${m.householdRole}</span>
          </li>
        `
      )
      .join("");

    const card = document.createElement("article");
    card.className = "household-card";
    card.innerHTML = `
      <div class="household-card-top">
        <span class="household-code">${group.householdId}</span>
        <span class="household-purok">${group.purok}</span>
      </div>
      <div class="household-head">
        Head: <strong>${headName}</strong> • ${group.members.length} member(s)
      </div>
      <div class="household-sub">${group.address}</div>
      <ul class="household-members">
        ${memberItemsHtml}
      </ul>
    `;

    container.appendChild(card);
  });
}
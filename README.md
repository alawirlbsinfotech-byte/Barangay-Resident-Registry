# Barangay-Resident-Registry

## Student & Course Information

Name: Alawi, Rohaim L.
Section: BSIT-3A
Project Type: Front-End Only UI Prototype (HTML5, CSS3, Vanilla JavaScript — Mock Data Only)

## How to Open or Run the Prototype
1. Clone or open the project folder in **Visual Studio Code**.
2. Ensure the **Live Server** extension is installed.
3. Open `index.html` and click **Go Live** in the VS Code status bar (or open `http://localhost:5500/index.html` in a web browser).
4. No backend or database setup is required; sample records load automatically from `js/data.js` and stay in browser memory during the session.

## Functional Requirements (FR1–FR7) Checklist
* [✔] **FR1 — Resident Directory Browsing:** Displays resident records in the **Resident Registry Table** (`#resident-table`) and summary counters in the top cards (`Residents` view).

* [✔] **FR2 — Search & Filter Residents:** Filter by name, Resident ID, or Household ID via `#search-input`, filter by Purok (`#purok-filter`) or Sector (`#sector-filter`), and reset with `#reset-filters-btn`.

* [✔] **FR3 — Register New Resident:** Opens the **Register New Resident** modal (`#resident-form-modal`) via `+ Register Resident` (`#open-register-btn`) to add a record to the prototype list.

* [✔] **FR4 — View Resident Profile:** Clicking **View** on a row opens the slide-over **Resident Profile Details** drawer (`#profile-drawer`) showing full details and household members.

* [✔] **FR5 — Edit Resident Record:** Clicking **Edit** (or **Edit Record** in the drawer) opens the form pre-filled with existing data to update the record.

* [✔] **FR6 — Delete Resident Record:** Clicking **Delete** opens the **Confirm Record Removal** dialog (`#delete-confirm-modal`) to remove a record from the current UI state.

* [✔]**FR7 — Household Grouping:** Switching to **Households** in the left sidebar (`#nav-households`) opens `#households-view` grouping residents by Household ID, Head of Family, and Purok.

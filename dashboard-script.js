// Nepal NID Dashboard Script

document.addEventListener('DOMContentLoaded', function () {
    const newEnrollmentBtn = document.getElementById('newEnrollmentBtn');
    const searchInput = document.getElementById('searchInput');
    const entriesSelect = document.getElementById('entriesSelect');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    // Sample data (empty for now, can be populated later)
    let applications = [];

    // Load data from localStorage
    const savedData = JSON.parse(localStorage.getItem('nid_enrollment') || '{}');
    if (savedData && savedData.requestNo) {
        applications.push({
            applicationNo: savedData.requestNo,
            name: `${savedData.firstNameNp || ''} ${savedData.lastNameNp || ''}`.trim() || 'Unknown',
            dob: savedData.dobNp || 'N/A',
            status: 'In Progress' // Mock status
        });
    }
    let currentPage = 1;
    let entriesPerPage = 10;

    // New Enrollment button click
    newEnrollmentBtn.addEventListener('click', function () {
        // Navigate to enrollment form
        window.location.href = 'enrollment.html';
    });

    // Search functionality
    searchInput.addEventListener('input', function () {
        filterAndDisplayData();
    });

    // Entries per page change
    entriesSelect.addEventListener('change', function () {
        entriesPerPage = parseInt(this.value);
        currentPage = 1;
        filterAndDisplayData();
    });

    // Pagination buttons
    prevBtn.addEventListener('click', function () {
        if (currentPage > 1) {
            currentPage--;
            filterAndDisplayData();
        }
    });

    nextBtn.addEventListener('click', function () {
        const totalPages = Math.ceil(applications.length / entriesPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            filterAndDisplayData();
        }
    });

    // Filter and display data
    function filterAndDisplayData() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredData = applications.filter(app => {
            return (
                app.applicationNo.toLowerCase().includes(searchTerm) ||
                app.name.toLowerCase().includes(searchTerm) ||
                app.dob.toLowerCase().includes(searchTerm) ||
                app.status.toLowerCase().includes(searchTerm)
            );
        });

        displayData(filteredData);
    }

    // Display data in table
    function displayData(data) {
        const tableBody = document.getElementById('tableBody');
        const showingInfo = document.querySelector('.showing-info');

        if (data.length === 0) {
            tableBody.innerHTML = '<tr class="no-data"><td colspan="6">No data available in table</td></tr>';
            showingInfo.textContent = 'Showing 0 to 0 of 0 entries';
            return;
        }

        const start = (currentPage - 1) * entriesPerPage;
        const end = Math.min(start + entriesPerPage, data.length);
        const pageData = data.slice(start, end);

        tableBody.innerHTML = pageData.map((app, index) => `
            <tr>
                <td>${start + index + 1}</td>
                <td>${app.applicationNo}</td>
                <td>${app.name}</td>
                <td>${app.dob}</td>
                <td>${app.status}</td>
                <td>
                    <button class="action-btn edit-btn">Edit</button>
                    <button class="action-btn delete-btn">Delete</button>
                    <button class="action-btn view-btn" data-id="${app.applicationNo}">View</button>
                </td>
            </tr>
        `).join('');

        showingInfo.textContent = `Showing ${start + 1} to ${end} of ${data.length} entries`;

        // Update pagination button states
        prevBtn.disabled = currentPage === 1;
        nextBtn.disabled = currentPage >= Math.ceil(data.length / entriesPerPage);
    }

    // Initial display
    filterAndDisplayData();
});

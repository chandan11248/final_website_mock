// Nepal NID Enrollment Form Script

document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const copyAddressCheckbox = document.getElementById('copyAddress');

    const tabOrder = ['applicant', 'contact', 'citizenship', 'family', 'appointment', 'preview'];
    let currentTabIndex = 0;
    let completedTabs = new Set();

    // Generate random request number
    const requestNo = document.getElementById('requestNo');
    requestNo.value = Math.floor(Math.random() * 9000000000000) + 1000000000000;

    // Tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');
            switchTab(targetTab);
        });
    });

    function switchTab(targetTab) {
        // Mark current tab as completed when moving away
        if (currentTabIndex < tabOrder.indexOf(targetTab)) {
            completedTabs.add(tabOrder[currentTabIndex]);
        }

        // Update tab buttons
        tabs.forEach(t => {
            t.classList.remove('active');
            const tabName = t.getAttribute('data-tab');
            if (completedTabs.has(tabName)) {
                t.classList.add('completed');
            }
        });

        const activeTab = document.querySelector(`[data-tab="${targetTab}"]`);
        activeTab.classList.add('active');
        // Remove completed class from active tab (active takes precedence visually but we still track it)
        // Actually keep both - completed shows green, active shows blue
        if (completedTabs.has(targetTab)) {
            activeTab.classList.remove('active');
            activeTab.classList.add('completed');
            activeTab.classList.add('active');
        }

        // Update tab contents
        tabContents.forEach(content => content.classList.remove('active'));
        document.getElementById(`${targetTab}-content`).classList.add('active');

        // Update current index
        currentTabIndex = tabOrder.indexOf(targetTab);

        // Update button visibility and text
        updateButtons();

        // Update preview if moving to preview tab
        if (targetTab === 'preview') {
            updatePreview();
        }
    }

    function updatePreview() {
        const previewContainer = document.getElementById('preview-data-container');
        if (!previewContainer) return;

        // Helper to get value safely
        const getVal = (id) => {
            const el = document.getElementById(id);
            if (!el) return '-';
            if (el.tagName === 'SELECT') {
                // Try to get selected text content first if it exists, otherwise value
                if (el.selectedIndex >= 0) {
                    return el.options[el.selectedIndex].text;
                }
                return el.value || '-';
            }
            return el.value || '-';
        };

        // Helper to create row
        const createRow = (label, value) => `
            <div class="preview-row">
                <span class="preview-label">${label}</span>
                <span class="preview-value">${value}</span>
            </div>
        `;

        // Helper to create section
        const createSection = (title, rows) => `
            <div class="preview-section">
                <div class="preview-section-title">${title}</div>
                <div class="preview-grid">
                    ${rows}
                </div>
            </div>
        `;

        // Applicant Data
        const applicantRows = [
            createRow('First Name (Nepali)', getVal('firstNameNp')),
            createRow('First Name (English)', getVal('firstNameEn')),
            createRow('Middle Name (Nepali)', getVal('middleNameNp')),
            createRow('Middle Name (English)', getVal('middleNameEn')),
            createRow('Last Name (Nepali)', getVal('lastNameNp')),
            createRow('Last Name (English)', getVal('lastNameEn')),
            createRow('Date of Birth (BS)', getVal('dobNp')),
            createRow('Date of Birth (AD)', getVal('dobEn')),
            createRow('Birth Place', getVal('birthPlace')),
            createRow('Gender', getVal('gender')),
            createRow('Marital Status', getVal('maritalStatus')),
            createRow('Education', getVal('education')),
            createRow('Profession', getVal('profession')),
            createRow('Caste', getVal('caste')),
            createRow('Religion', getVal('religion'))
        ].join('');

        // Citizenship Details
        const citizenshipRows = [
            createRow('Citizenship No.', getVal('citizenshipNo')),
            createRow('Citizenship Type', getVal('ccType')),
            createRow('Issue District', getVal('district')),
            createRow('Issue Date', getVal('issueDate')),
            createRow('Front Photo', document.getElementById('citizenshipFront')?.getAttribute('data-compressed') ? 'Uploaded' : 'Not Uploaded'),
            createRow('Back Photo', document.getElementById('citizenshipBack')?.getAttribute('data-compressed') ? 'Uploaded' : 'Not Uploaded')
        ].join('');

        // Contact Details
        const contactRows = [
            createRow('Phone No.', getVal('phoneNo')),
            createRow('Mobile No.', getVal('mobileNo')),
            // Permanent
            createRow('Permanent State', getVal('permState')),
            createRow('Permanent District', getVal('permDistrict')),
            createRow('Permanent Local Level', getVal('permLocalLevel')),
            createRow('Permanent Ward No', getVal('permWardNo')),
            createRow('Permanent Tole (Np)', getVal('permVillage')),
            createRow('Permanent Tole (En)', getVal('permVillageEn')),
            // Temporary
            createRow('Temporary State', getVal('tempState')),
            createRow('Temporary District', getVal('tempDistrict')),
            createRow('Temporary Local Level', getVal('tempLocalLevel')),
            createRow('Temporary Ward No', getVal('tempWardNo')),
            createRow('Temporary Tole (Np)', getVal('tempVillage')),
            createRow('Temporary Tole (En)', getVal('tempVillageEn'))
        ].join('');

        // Family Details
        const familyRows = [
            // Father
            createRow('Father\'s Name (Np)', `${getVal('fatherFirstNameNp')} ${getVal('fatherLastNameNp')}`),
            createRow('Father\'s Name (En)', `${getVal('fatherFirstNameEn')} ${getVal('fatherLastNameEn')}`),
            // Mother
            createRow('Mother\'s Name (Np)', `${getVal('motherFirstNameNp')} ${getVal('motherLastNameNp')}`),
            createRow('Mother\'s Name (En)', `${getVal('motherFirstNameEn')} ${getVal('motherLastNameEn')}`),
            // Grandfather
            createRow('Grandfather\'s Name (Np)', `${getVal('grandfatherFirstNameNp')} ${getVal('grandfatherLastNameNp')}`),
            createRow('Grandfather\'s Name (En)', `${getVal('grandfatherFirstNameEn')} ${getVal('grandfatherLastNameEn')}`),
            // Grandmother
            createRow('Grandmother\'s Name (Np)', `${getVal('grandmotherFirstNameNp')} ${getVal('grandmotherLastNameNp')}`),
            createRow('Grandmother\'s Name (En)', `${getVal('grandmotherFirstNameEn')} ${getVal('grandmotherLastNameEn')}`),
            // Spouse
            maritalStatusEl && maritalStatusEl.value === 'married' ? [
                createRow('Spouse\'s Name (Np)', `${getVal('spouseFirstNameNp')} ${getVal('spouseLastNameNp')}`),
                createRow('Spouse\'s Name (En)', `${getVal('spouseFirstNameEn')} ${getVal('spouseLastNameEn')}`)
            ].join('') : ''
        ].join('');

        // Appointment Details
        const apptRows = [
            createRow('Biometric Location', getVal('appointmentLocation')),
            createRow('Appointment Date', getVal('appointmentDate'))
        ].join('');

        // Build Full HTML
        previewContainer.innerHTML =
            createSection('Applicant Information', applicantRows) +
            createSection('Citizenship Information', citizenshipRows) +
            createSection('Contact Details', contactRows) +
            createSection('Family Details', familyRows) +
            createSection('Appointment Details', apptRows);
    }

    function updateButtons() {
        // Show/hide Previous button
        if (currentTabIndex === 0) {
            prevBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'inline-block';
        }

        // Update Next button text
        if (currentTabIndex === tabOrder.length - 1) {
            nextBtn.textContent = 'Submit';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    // Previous button click
    prevBtn.addEventListener('click', function () {
        if (currentTabIndex > 0) {
            currentTabIndex--;
            switchTab(tabOrder[currentTabIndex]);
        }
    });

    // Next button click
    nextBtn.addEventListener('click', function () {
        if (currentTabIndex < tabOrder.length - 1) {
            // Mark current tab as completed
            completedTabs.add(tabOrder[currentTabIndex]);
            updateTabStyles();

            // Move to next tab
            currentTabIndex++;
            switchTab(tabOrder[currentTabIndex]);
        } else {
            // Submit form
            submitForm();
        }
    });

    function updateTabStyles() {
        tabs.forEach(t => {
            const tabName = t.getAttribute('data-tab');
            if (completedTabs.has(tabName) && !t.classList.contains('active')) {
                t.classList.add('completed');
            }
        });
    }

    // Copy Permanent Address to Temporary Address
    if (copyAddressCheckbox) {
        copyAddressCheckbox.addEventListener('change', function () {
            if (this.checked) {
                const fields = ['State', 'District', 'LocalLevel', 'WardNo', 'Village', 'VillageEn'];
                fields.forEach(f => {
                    const permEl = document.getElementById(`perm${f}`);
                    const tempEl = document.getElementById(`temp${f}`);
                    if (permEl && tempEl) tempEl.value = permEl.value;
                });
            } else {
                ['State', 'District', 'LocalLevel', 'WardNo', 'Village', 'VillageEn'].forEach(f => {
                    const tempEl = document.getElementById(`temp${f}`);
                    if (tempEl) tempEl.value = '';
                });
            }
        });
    }


    // Auto-convert DOB (Mock logic)
    const dobNpEl = document.getElementById('dobNp');
    const dobEnEl = document.getElementById('dobEn');
    if (dobNpEl && dobEnEl) {
        dobNpEl.addEventListener('input', function () {
            const val = this.value;
            if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
                // Mock: BS to AD offset is ~56 years, 8 months, 17 days
                const [y, m, d] = val.split('-').map(Number);
                const adYear = y - 57;
                const adMonth = m; // Approximate
                const adDay = d; // Approximate
                dobEnEl.value = `${adYear}-${String(adMonth).padStart(2, '0')}-${String(adDay).padStart(2, '0')}`;
            }
        });
    }

    // Marital Status Logic
    const maritalStatusEl = document.getElementById('maritalStatus');
    const spouseSection = document.getElementById('spouseSection');
    if (maritalStatusEl && spouseSection) {
        maritalStatusEl.addEventListener('change', function () {
            spouseSection.style.display = (this.value === 'married') ? 'block' : 'none';
        });
        // Initial state
        spouseSection.style.display = (maritalStatusEl.value === 'married') ? 'block' : 'none';
    }

    // Form submission
    function submitForm() {
        // Collect form data
        const formData = {
            requestNo: requestNo.value,
            // Applicant Data
            firstNameNp: document.getElementById('firstNameNp')?.value || '',
            firstNameEn: document.getElementById('firstNameEn')?.value || '',
            middleNameNp: document.getElementById('middleNameNp')?.value || '',
            middleNameEn: document.getElementById('middleNameEn')?.value || '',
            lastNameNp: document.getElementById('lastNameNp')?.value || '',
            lastNameEn: document.getElementById('lastNameEn')?.value || '',
            dobNp: document.getElementById('dobNp')?.value || '',
            dobEn: document.getElementById('dobEn')?.value || '',
            birthPlace: document.getElementById('birthPlace')?.value || '',
            // Citizenship Details
            citizenshipNo: document.getElementById('citizenshipNo')?.value || '',
            ccType: document.getElementById('ccType')?.value || '',
            issueDate: document.getElementById('issueDate')?.value || '',
            district: document.getElementById('district')?.value || '',
            gender: document.getElementById('gender')?.value || '',
            maritalStatus: document.getElementById('maritalStatus')?.value || '',
            education: document.getElementById('education')?.value || '',
            profession: document.getElementById('profession')?.value || '',
            caste: document.getElementById('caste')?.value || '',
            religion: document.getElementById('religion')?.value || '',
            // Contact Details - Permanent Address
            phoneNo: document.getElementById('phoneNo')?.value || '',
            mobileNo: document.getElementById('mobileNo')?.value || '',
            permState: document.getElementById('permState')?.value || '',
            permDistrict: document.getElementById('permDistrict')?.value || '',
            permLocalLevel: document.getElementById('permLocalLevel')?.value || '',
            permWardNo: document.getElementById('permWardNo')?.value || '',
            permVillage: document.getElementById('permVillage')?.value || '',
            permVillageEn: document.getElementById('permVillageEn')?.value || '',
            // Contact Details - Temporary Address
            tempState: document.getElementById('tempState')?.value || '',
            tempDistrict: document.getElementById('tempDistrict')?.value || '',
            tempLocalLevel: document.getElementById('tempLocalLevel')?.value || '',
            tempWardNo: document.getElementById('tempWardNo')?.value || '',
            tempVillage: document.getElementById('tempVillage')?.value || '',
            tempVillageEn: document.getElementById('tempVillageEn')?.value || '',

            // Citizenship Documents (metadata)
            citizenshipFront: document.getElementById('citizenshipFront')?.getAttribute('data-compressed') ? 'Uploaded (Compressed)' : '',
            citizenshipBack: document.getElementById('citizenshipBack')?.getAttribute('data-compressed') ? 'Uploaded (Compressed)' : '',

            // Additional Contact Info
            contactPhone: document.getElementById('phoneNo')?.value || '',

            // Family Details (Streamlined submission)
            familyData: {
                father: { nameNp: `${getVal('fatherFirstNameNp')} ${getVal('fatherLastNameNp')}`, nin: getVal('fatherNIN') },
                mother: { nameNp: `${getVal('motherFirstNameNp')} ${getVal('motherLastNameNp')}`, nin: getVal('motherNIN') },
                grandfather: { nameNp: `${getVal('grandfatherFirstNameNp')} ${getVal('grandfatherLastNameNp')}`, nin: getVal('grandfatherNIN') },
                grandmother: { nameNp: `${getVal('grandmotherFirstNameNp')} ${getVal('grandmotherLastNameNp')}`, nin: getVal('grandmotherNIN') },
                spouse: maritalStatusEl && maritalStatusEl.value === 'married' ? { nameNp: `${getVal('spouseFirstNameNp')} ${getVal('spouseLastNameNp')}`, nin: getVal('spouseNIN') } : null
            }
        };

        // Helper function for getVal
        function getVal(id) {
            const el = document.getElementById(id);
            return el ? el.value : '';
        }

        // Store data
        localStorage.setItem('nid_enrollment', JSON.stringify(formData));

        // Show success modal instead of alert
        showSuccessModal(formData.requestNo);
    }

    // Success Modal Function
    function showSuccessModal(referenceId) {
        const modal = document.getElementById('successModal');
        const modalRefId = document.getElementById('modalReferenceId');
        const modalOkBtn = document.getElementById('modalOkBtn');
        const modalCloseBtn = document.getElementById('modalCloseBtn');

        // Set reference ID
        if (modalRefId) {
            modalRefId.textContent = referenceId;
        }

        // Show modal
        if (modal) {
            modal.classList.add('show');
        }

        // Close button handler
        const closeModal = () => {
            if (modal) {
                modal.classList.remove('show');
            }
            // Redirect to dashboard after a short delay
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 300);
        };

        // Add event listeners
        if (modalOkBtn) {
            modalOkBtn.addEventListener('click', closeModal);
        }

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeModal);
        }

        // Close on overlay click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal();
                }
            });
        }
    }

    // Set today's date for DOB field
    const today = new Date().toISOString().split('T')[0];
    const dobEn = document.getElementById('dobEn');
    if (dobEn) {
        dobEn.value = today;
    }

    // Initialize button states
    updateButtons();

    // Nepali Date Picker Logic
    const dateInput = document.getElementById('appointmentDate');
    const datepicker = document.getElementById('nepaliDatepicker');
    const ndpGrid = document.getElementById('ndpGrid');

    // Toggle datepicker
    if (dateInput) {
        dateInput.addEventListener('click', function (e) {
            e.stopPropagation();
            datepicker.classList.toggle('show');
            generateCalendar(2082, 8); // Default to Poush 2082
        });
    }

    // Close datepicker when clicking outside
    document.addEventListener('click', function (e) {
        if (datepicker && !datepicker.contains(e.target) && e.target !== dateInput) {
            datepicker.classList.remove('show');
        }
    });

    if (datepicker) {
        datepicker.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }

    function generateCalendar(year, month) {
        if (!ndpGrid) return;

        ndpGrid.innerHTML = '';

        // Mock data for Poush 2082 (starts on Tuesday)
        const daysInMonth = 30; // Poush usually has 29 or 30 days
        const startDay = 2; // 0=Sun, 1=Mon, 2=Tue...

        // Add empty cells for days before start of month
        for (let i = 0; i < startDay; i++) {
            const emptyCell = document.createElement('div');
            emptyCell.className = 'ndp-day empty';
            ndpGrid.appendChild(emptyCell);
        }

        // Add days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayCell = document.createElement('div');
            dayCell.className = 'ndp-day';
            dayCell.textContent = toNepaliDigits(day);

            // Mark 21 as selected (mock default) or check against input
            if (day === 21) {
                // dayCell.classList.add('selected'); // Optional: pre-select 21 logic
            }

            dayCell.addEventListener('click', function () {
                // Remove selected class from all
                document.querySelectorAll('.ndp-day').forEach(d => d.classList.remove('selected'));
                // Add to clicked
                this.classList.add('selected');

                // Set value
                const monthName = document.getElementById('ndpMonth').options[month].text;
                dateInput.value = `${year}-${month + 1}-${day} (${monthName} ${day})`;

                // Hide picker
                setTimeout(() => {
                    datepicker.classList.remove('show');
                }, 200);
            });

            ndpGrid.appendChild(dayCell);
        }
    }

    function toNepaliDigits(num) {
        const nepaliDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
        return num.toString().split('').map(d => nepaliDigits[d]).join('');
    }

    // --- Image Compression Logic ---
    const MAX_SIZE_KB = 500;

    function handleFileUpload(inputId, previewId, cardId) {
        const input = document.getElementById(inputId);
        const preview = document.getElementById(previewId);
        const card = document.getElementById(cardId);
        const suffix = inputId.toLowerCase().includes('front') ? 'Front' : 'Back';

        const originalSizeEl = document.getElementById(`originalSize${suffix}`);
        const compressedSizeEl = document.getElementById(`compressedSize${suffix}`);
        const savingsEl = document.getElementById(`savings${suffix}`);
        const statusHeader = card?.querySelector('.status-header');

        if (!input) return;

        input.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (!file) return;

            // Show card and set to processing
            card.classList.add('visible');
            statusHeader.className = 'status-header processing';
            statusHeader.innerHTML = '<div class="loading-spinner"></div><span>प्रशोधन हुँदैछ...</span>';
            preview.classList.remove('visible');

            compressImage(file, MAX_SIZE_KB, function (compressedDataUrl) {
                // Determine size saving
                const originalSize = file.size / 1024;
                const compressedSize = (compressedDataUrl.length * 3 / 4) / 1024; // approx base64 size
                const savings = ((originalSize - compressedSize) / originalSize * 100).toFixed(1);

                // Update UI
                preview.innerHTML = `<img src="${compressedDataUrl}" alt="Preview" class="preview-img">`;
                preview.classList.add('visible');

                originalSizeEl.textContent = `${originalSize.toFixed(2)} KB`;
                compressedSizeEl.textContent = `${compressedSize.toFixed(2)} KB`;
                savingsEl.textContent = `${savings}% बचत - सफलतापूर्वक खुम्चाइयो`;

                statusHeader.className = 'status-header success';
                statusHeader.innerHTML = '<span class="success-icon">✅</span><span>सफलतापूर्वक खुम्चाइयो</span>';

                // Store compressed data in attribute for submission
                input.setAttribute('data-compressed', compressedDataUrl);
            });
        });
    }

    function compressImage(file, maxSizeKB, callback) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = function (event) {
            const img = new Image();
            img.src = event.target.result;
            img.onload = function () {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // Max dimensions to avoid massive canvas
                const MAX_DIM = 1600;
                if (width > MAX_DIM || height > MAX_DIM) {
                    if (width > height) {
                        height = Math.round(height * (MAX_DIM / width));
                        width = MAX_DIM;
                    } else {
                        width = Math.round(width * (MAX_DIM / height));
                        height = MAX_DIM;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                let quality = 0.9;
                let dataUrl = canvas.toDataURL('image/jpeg', quality);

                // Reduce quality until size is under limit
                // Simple iterative approach
                const checkSize = (url) => (url.length * 3 / 4) / 1024;

                const attemptCompression = () => {
                    let currentSize = checkSize(dataUrl);
                    if (currentSize > maxSizeKB && quality > 0.1) {
                        quality -= 0.1;
                        dataUrl = canvas.toDataURL('image/jpeg', quality);
                        attemptCompression();
                    } else {
                        callback(dataUrl);
                    }
                };

                attemptCompression();
            };
        };
    }

    // Initialize file handlers
    handleFileUpload('citizenshipFront', 'previewFront', 'cardFront');
    handleFileUpload('citizenshipBack', 'previewBack', 'cardBack');

});

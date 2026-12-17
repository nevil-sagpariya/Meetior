// ============================================================================
    // APPLICATION STATE & SECURITY HELPERS
    // ============================================================================
    function escapeHtml(val) {
      if (val === null || val === undefined) return '';
      return String(val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    let currentUser = null;
    let currentDetailIndex = 3;
    let nearMeActive = false;
    let uploadedCoverDataUrl = null;
    let selectedRegRole = 'Attendee'; // default to Attendee role

    const EVENTS_DATA = [
      {
        id: 1,
        title: "Ahmedabad National Book Fair & Lit Meet",
        homeDate: "Saturday, 10:00 AM",
        browseDate: "Sat, Oct 24 · 10:00 AM",
        fullDate: "Saturday, Oct 24, 2026 · 10:00 AM - 6:00 PM",
        dayTag: "Sat",
        category: "Art",
        location: "Riverfront Event Centre, Ahmedabad",
        fullLocation: "Sabarmati Riverfront Event Centre, Behind Tagore Hall, Paldi, Ahmedabad, Gujarat, India",
        organizer: "Gujarat Readers Guild & Lit Club",
        priceLabel: "Free",
        isFree: true,
        nearMe: true,
        image_url: "/uploads/events/bookfair.jpg",
        description: "Ahmedabad's grand public gathering for book lovers, avid readers, authors, and poets. Join open storytelling circles, browse thousands of books from indie publishers, participate in the reader book-swap corner, and attend live author interactions."
      },
      {
        id: 2,
        title: "Old City Heritage & Pols Photowalk",
        homeDate: "Sunday, 7:00 AM",
        browseDate: "Sun, Oct 25 · 7:00 AM",
        fullDate: "Sunday, Oct 25, 2026 · 7:00 AM - 10:00 AM",
        dayTag: "Sun",
        category: "Heritage",
        location: "Old City Pols, Ahmedabad",
        fullLocation: "Swaminarayan Mandir Gate, Kalupur, Old City, Ahmedabad, Gujarat, India",
        organizer: "Heritage Walkers Collective",
        priceLabel: "Free",
        isFree: true,
        nearMe: true,
        image_url: "/uploads/events/heritagewalk.jpg",
        description: "A public morning gathering exploring the historic pols, carved wooden facades, and hidden courtyards of UNESCO World Heritage City Ahmedabad. Bring your camera or phone—photographers, walkers, and history lovers all welcome!"
      },
      {
        id: 3,
        title: "Sabarmati Open Air Indie Music & Acoustic Jam",
        homeDate: "Saturday, 6:30 PM",
        browseDate: "Sat, Oct 31 · 6:30 PM",
        fullDate: "Saturday, Oct 31, 2026 · 6:30 PM - 10:00 PM",
        dayTag: "Sat",
        category: "Music",
        location: "Natarani Amphitheatre, Ahmedabad",
        fullLocation: "Natarani Amphitheatre Lawn, Usmanpura, Riverfront West, Ahmedabad, Gujarat, India",
        organizer: "Amdavad Acoustic & Indie Circle",
        priceLabel: "Free",
        isFree: true,
        nearMe: false,
        image_url: "/uploads/events/musicjam.jpg",
        description: "An open community acoustic music meetup under the evening sky. Acoustic guitarists, percussionists, singers, and music lovers gather on the lawn for an unplugged community jam. Everyone is welcome to listen, sing along, or play!"
      },
      {
        id: 4,
        title: "Amdavad Street Food & Khau Galli Festival",
        homeDate: "Friday, 5:00 PM",
        browseDate: "Fri, Nov 6 · 5:00 PM",
        fullDate: "Friday, Nov 6, 2026 · 5:00 PM - 10:30 PM",
        dayTag: "Fri",
        category: "Food",
        location: "Riverfront Food Park, Ahmedabad",
        fullLocation: "Near Vallabh Sadan, Sabarmati Riverfront, Ahmedabad, Gujarat, India",
        organizer: "Street Food Guild Ahmedabad",
        priceLabel: "₹50",
        isFree: false,
        nearMe: true,
        image_url: "/uploads/events/streetfood.jpg",
        description: "A vibrant public weekend gathering celebrating the authentic flavours of Gujarat and street food from across India. Featuring live food stalls, traditional chaat, artisanal desserts, and open family picnic seating."
      },
      {
        id: 5,
        title: "Weekend Developers & Open Source Meetup",
        homeDate: "Saturday, 11:00 AM",
        browseDate: "Sat, Nov 7 · 11:00 AM",
        fullDate: "Saturday, Nov 7, 2026 · 11:00 AM - 2:00 PM",
        dayTag: "Sat",
        category: "Technology",
        location: "AMA Hall, Vastrapur, Ahmedabad",
        fullLocation: "Ahmedabad Management Association (AMA), ATIRA Campus, Dr. Vikram Sarabhai Marg, Vastrapur, Ahmedabad",
        organizer: "Ahmedabad Open Source Community",
        priceLabel: "Free",
        isFree: true,
        nearMe: false,
        image_url: "/uploads/events/techmeetup.jpg",
        description: "A monthly gathering of developers, designers, engineering students, and tech enthusiasts. Lightning talks on AI and full-stack engineering, collaborative open-source sprints, and networking over coffee and snacks."
      },
      {
        id: 6,
        title: "Community Clay Pottery & Terracotta Workshop",
        homeDate: "Sunday, 4:00 PM",
        browseDate: "Sun, Nov 8 · 4:00 PM",
        fullDate: "Sunday, Nov 8, 2026 · 4:00 PM - 7:00 PM",
        dayTag: "Sun",
        category: "Art",
        location: "Kanoria Centre, CEPT, Ahmedabad",
        fullLocation: "Kanoria Centre for Arts Garden, CEPT Campus, Navrangpura, Ahmedabad, Gujarat, India",
        organizer: "Mitti & Clay Collective",
        priceLabel: "₹150",
        isFree: false,
        nearMe: true,
        image_url: "/uploads/events/potterycraft.jpg",
        description: "A hands-on public community craft gathering in the open garden. Learn pottery wheel throwing, terracotta sculpting, and handmade ceramic art from master artisans. All clay, glazes, and tools provided."
      },
      {
        id: 7,
        title: "Sunday Morning Riverfront Yoga & Wellness Circle",
        homeDate: "Sunday, 6:30 AM",
        browseDate: "Sun, Nov 15 · 6:30 AM",
        fullDate: "Sunday, Nov 15, 2026 · 6:30 AM - 8:30 AM",
        dayTag: "Sun",
        category: "Outdoors",
        location: "Riverfront Flower Park, Ahmedabad",
        fullLocation: "Riverfront Flower Park Lawn, Ellis Bridge Promenade, Ahmedabad, Gujarat, India",
        organizer: "Riverfront Morning Wellness Club",
        priceLabel: "Free",
        isFree: true,
        nearMe: true,
        image_url: "/uploads/events/morningyoga.jpg",
        description: "Wake up to fresh morning air and join hundreds of fellow citizens for guided morning Surya Namaskar, pranayama breathwork, and mindfulness meditation by the riverfront promenade. Bring your mat!"
      },
      {
        id: 8,
        title: "Kankaria Lakefront Evening Carnival & Puppet Show",
        homeDate: "Saturday, 5:00 PM",
        browseDate: "Sat, Nov 21 · 5:00 PM",
        fullDate: "Saturday, Nov 21, 2026 · 5:00 PM - 9:00 PM",
        dayTag: "Sat",
        category: "Carnival",
        location: "Kankaria Lake, Ahmedabad",
        fullLocation: "Kankaria Lakefront Gate 1, Maninagar, Ahmedabad, Gujarat, India",
        organizer: "Amdavad Cultural Fest Team",
        priceLabel: "₹30",
        isFree: false,
        nearMe: true,
        image_url: "/uploads/events/kankariacarnival.jpg",
        description: "A lively family-friendly lakeside gathering featuring traditional Gujarati folk puppetry (Kathputli), street performers, carnival games, magic acts, and sunset boat rides around Kankaria Lake."
      },
      {
        id: 9,
        title: "Koba Sunset Heritage Cycling Meet",
        homeDate: "Saturday, 5:30 PM",
        browseDate: "Sat, Nov 21 · 5:30 PM",
        fullDate: "Saturday, Nov 21, 2026 · 5:30 PM - 8:00 PM",
        dayTag: "Sat",
        category: "Outdoors",
        location: "Koba Circle, Gandhinagar",
        fullLocation: "Koba Circle Garden Grounds, Koba, Gandhinagar District, Gujarat, India",
        organizer: "Gandhinagar Cyclists Group",
        priceLabel: "₹100",
        isFree: false,
        nearMe: false,
        image_url: "/uploads/events/heritagewalk.jpg",
        description: "A delightful evening cycling tour starting from Koba Circle along the scenic greenery of Gandhinagar. Refreshments and cycle maintenance check provided."
      },
      {
        id: 10,
        title: "Surat Tapi Riverside Folk Night & Lok Dairo",
        homeDate: "Sunday, 7:00 PM",
        browseDate: "Sun, Nov 22 · 7:00 PM",
        fullDate: "Sunday, Nov 22, 2026 · 7:00 PM - 10:30 PM",
        dayTag: "Sun",
        category: "Music",
        location: "Tapi Riverfront, Surat",
        fullLocation: "Tapi Riverfront Walkway, Adajan, Surat, Gujarat, India",
        organizer: "Surat Cultural Mandal",
        priceLabel: "Free",
        isFree: true,
        nearMe: false,
        image_url: "/uploads/events/musicjam.jpg",
        description: "Traditional Gujarati Dayro and folk musical gathering on the Tapi riverfront walkway. Relish the local cultural spirit with renowned folk artists and community listeners."
      }
    ];

    // ============================================================================
    // WORKING EYE ICON TOGGLE (REGISTER & LOGIN)
    // ============================================================================
    const EYE_OPEN_SVG = `
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    `;
    const EYE_CLOSED_SVG = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    `;

    function togglePasswordField(inputId, iconId) {
      const inputEl = document.getElementById(inputId);
      const iconEl = document.getElementById(iconId);
      if (!inputEl) return;

      if (inputEl.type === 'password') {
        inputEl.type = 'text';
        if (iconEl) iconEl.innerHTML = EYE_CLOSED_SVG;
      } else {
        inputEl.type = 'password';
        if (iconEl) iconEl.innerHTML = EYE_OPEN_SVG;
      }
    }

    function clearMockConfirmText(inputEl) {
      if (inputEl.value === 'Does not match Password.') {
        inputEl.value = '';
        inputEl.type = 'password';
        const iconEl = document.getElementById('eyeIconRegConfirm');
        if (iconEl) iconEl.innerHTML = EYE_OPEN_SVG;
      }
    }

    // ============================================================================
    // DAY / NIGHT THEME SYSTEM (AUTOMATIC + MANUAL TOGGLE)
    // ============================================================================
    let currentThemeMode = 'auto'; // 'auto' | 'day' | 'night'

    function isNightTimeNow() {
      const hr = new Date().getHours();
      // Night is from 7:00 PM (19:00) to 6:00 AM (05:59)
      return (hr >= 19 || hr < 6);
    }

    // Calculates real lunar moon phase or hand-drawn half moon based on calendar date
    function getMoonPhaseSvgData(date = new Date()) {
      // Known reference new moon: Jan 11, 2024 at 11:57 UTC
      const knownNewMoon = new Date(Date.UTC(2024, 0, 11, 11, 57)).getTime();
      const diffMs = date.getTime() - knownNewMoon;
      const days = diffMs / 86400000;
      const synodicMonth = 29.53058867;
      const cycleDay = (days % synodicMonth + synodicMonth) % synodicMonth;

      if (cycleDay >= 5.5 && cycleDay <= 9.5) {
        // First Quarter (Half Moon)
        return { 
          name: 'First Quarter Half Moon', 
          path: 'M70,36 A34,34 0 0,1 70,104 A34,34 0 0,0 70,36 Z' 
        };
      } else if (cycleDay >= 20.0 && cycleDay <= 24.0) {
        // Third Quarter (Half Moon)
        return { 
          name: 'Third Quarter Half Moon', 
          path: 'M70,36 A34,34 0 0,0 70,104 A34,34 0 0,1 70,36 Z' 
        };
      } else if (cycleDay > 9.5 && cycleDay < 20.0) {
        // Waxing Gibbous / Full Moon / Waning Gibbous
        return { 
          name: 'Illuminated Glowing Moon', 
          path: 'M70,36 A34,34 0 1,1 69.9,36 Z' 
        };
      } else {
        // Crescent Moon
        return { 
          name: 'Crescent Moon', 
          path: 'M70,36 A34,34 0 0,1 70,104 A22,34 0 0,0 70,36 Z' 
        };
      }
    }

    function applyTheme() {
      const isNight = (currentThemeMode === 'night') || (currentThemeMode === 'auto' && isNightTimeNow());
      document.body.classList.toggle('theme-night', isNight);
      
      const sun = document.getElementById('skySun');
      const moon = document.getElementById('skyMoon');
      const stars = document.getElementById('skyStars');
      const toggleIcon = document.getElementById('themeToggleIcon');
      const toggleLabel = document.getElementById('themeToggleLabel');
      const toggleBtn = document.getElementById('themeToggleBtn');

      if (isNight) {
        if (sun) sun.style.display = 'none';
        if (moon) {
          moon.style.display = 'block';
          const moonData = getMoonPhaseSvgData(new Date());
          const pathEl = document.getElementById('moonShapePath');
          if (pathEl) pathEl.setAttribute('d', moonData.path);
          moon.setAttribute('title', moonData.name);
        }
        if (stars) stars.style.display = 'block';
        if (toggleIcon) toggleIcon.textContent = '🌙';
        if (toggleLabel) toggleLabel.textContent = (currentThemeMode === 'auto') ? 'Auto (Night)' : 'Night';
        if (toggleBtn) toggleBtn.setAttribute('title', 'Current: Night Mode. Click to toggle Day / Night / Auto');
      } else {
        if (sun) sun.style.display = 'block';
        if (moon) moon.style.display = 'none';
        if (stars) stars.style.display = 'none';
        if (toggleIcon) toggleIcon.textContent = '☀️';
        if (toggleLabel) toggleLabel.textContent = (currentThemeMode === 'auto') ? 'Auto (Day)' : 'Day';
        if (toggleBtn) toggleBtn.setAttribute('title', 'Current: Day Mode. Click to toggle Day / Night / Auto');
      }
    }

    function toggleThemeManual() {
      const currentlyNight = document.body.classList.contains('theme-night');
      currentThemeMode = currentlyNight ? 'day' : 'night';
      try {
        localStorage.removeItem('meetior_theme_pref'); // Keep clean so page refresh follows local time
      } catch (_) {}
      applyTheme();
      if (currentThemeMode === 'night') {
        showToast('🌙 Night Sky, Stars & City Lights activated!');
      } else {
        showToast('☀️ Day Sky & Sunshine activated!');
      }
    }

    // ============================================================================
    // ORGANIZER EVENT MANAGEMENT: MY EVENTS, EDIT & CANCEL WITH AUTOMATIC REFUNDS
    // ============================================================================
    let cachedOrganizedEvents = [];

    async function loadMyOrganizedEventsPage() {
      const loadingEl = document.getElementById('myEventsLoading');
      const emptyEl = document.getElementById('myEventsEmpty');
      const listEl = document.getElementById('myEventsList');
      if (!listEl) return;

      loadingEl.style.display = 'block';
      emptyEl.style.display = 'none';
      listEl.innerHTML = '';

      try {
        const res = await API.getMyOrganizedEvents();
        loadingEl.style.display = 'none';
        const events = res && res.events ? res.events : [];
        cachedOrganizedEvents = events;

        if (events.length === 0) {
          emptyEl.style.display = 'block';
          return;
        }

        const now = new Date();
        listEl.innerHTML = events.map(ev => {
          const startDate = ev.start_datetime ? new Date(ev.start_datetime) : null;
          const isPast = startDate && now >= startDate;
          const isCompleted = ev.status === 'Completed';
          const isCancelled = ev.status === 'Cancelled';
          const canManage = !isPast && !isCompleted && !isCancelled;

          const numPrice = parseFloat(ev.price || 0);
          const isFree = isNaN(numPrice) || numPrice <= 0;
          const priceStr = isFree ? 'FREE' : ('₹' + (numPrice % 1 === 0 ? numPrice.toFixed(0) : numPrice.toFixed(2)));

          let statusBadge = '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#2e7d32;">Published</span>';
          if (isCancelled) {
            statusBadge = '<span class="status-badge" style="background:#ffebee; color:#c62828; border-color:#c62828;">Cancelled (100% Refunded)</span>';
          } else if (isCompleted || isPast) {
            statusBadge = '<span class="status-badge" style="background:#f5f5f5; color:#616161; border-color:#9e9e9e;">Completed / Ended</span>';
          }

          const confirmedCount = ev.registration_count !== undefined ? ev.registration_count : 0;
          const capacityTotal = ev.capacity || 50;

          return `
            <div class="sketch-box" style="padding: 18px; border: 2px solid #333; border-radius: 14px; background: #fff; box-shadow: 3px 3px 0 #333;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
                <div style="flex:1; min-width:280px;">
                  <div style="display:flex; gap:8px; align-items:center; margin-bottom:4px;">
                    ${statusBadge}
                    <span style="font-size:0.85rem; color:#777; font-family:var(--font-hand);">Category: ${escapeHtml(ev.category?.name || ev.category || 'General')}</span>
                  </div>
                  <h3 style="font-size: 1.35rem; margin: 0 0 6px 0; color:#222; cursor:pointer;" onclick="openEventDetailsById(${Number(ev.event_id)})">
                    ${escapeHtml(ev.title)}
                  </h3>
                  <div style="font-size:0.92rem; color:#555; display:flex; flex-wrap:wrap; gap:14px; margin-bottom:8px;">
                    <span>📅 ${startDate ? escapeHtml(startDate.toLocaleDateString('en-IN', { weekday:'short', day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })) : 'TBD'}</span>
                    <span>📍 ${escapeHtml(ev.location?.venue_name || ev.venue || 'Venue')}, ${escapeHtml(ev.location?.city || ev.city || 'City')}</span>
                    <span>🎟️ ${escapeHtml(priceStr)}</span>
                    <span>👥 <strong>${confirmedCount}</strong> / ${capacityTotal} Attendees</span>
                  </div>
                </div>

                <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
                  <button type="button" class="btn-sketch-white" onclick="openEventDetailsById(${ev.event_id})" style="padding:6px 12px; font-size:0.9rem;" title="View public details">
                    👁️ View
                  </button>
                  <button type="button" class="btn-sketch-white" onclick="openScannerForEvent(${ev.event_id})" style="color:#b71540; border-color:#b71540; padding:6px 12px; font-size:0.9rem;" title="Scan entry passes">
                    📷 Scanner
                  </button>
                  ${canManage ? `
                    <button type="button" class="btn-crayon-yellow" onclick="openEditEventModal(${ev.event_id})" style="padding:6px 14px; font-size:0.9rem; font-weight:700;">
                      ✏️ Edit
                    </button>
                    <button type="button" class="btn-sketch-white" onclick="promptCancelEvent(${ev.event_id})" style="color:#b71540; border-color:#b71540; padding:6px 14px; font-size:0.9rem; font-weight:700;">
                      ❌ Cancel & Refund
                    </button>
                  ` : `
                    <span style="font-size:0.85rem; color:#888; font-style:italic; padding:6px;">
                      ${isCancelled ? 'Cancelled' : 'Event Past'}
                    </span>
                  `}
                </div>
              </div>
            </div>
          `;
        }).join('');
      } catch (err) {
        loadingEl.style.display = 'none';
        listEl.innerHTML = `<div style="color:#b71540; padding:20px; text-align:center;">Failed to load events: ${escapeHtml(err.message)}</div>`;
      }
    }

    function openScannerForEvent(eventId) {
      navigateTo('scanner');
      setTimeout(() => {
        const sel = document.getElementById('scannerEventSelect');
        if (sel) {
          sel.value = eventId;
          loadScannerAttendance();
        }
      }, 300);
    }

    async function openEditEventModal(eventId) {
      if (!eventId) {
        eventId = window.currentDetailedEventId || (activeEventsList && activeEventsList[currentDetailIndex] ? (activeEventsList[currentDetailIndex].event_id || activeEventsList[currentDetailIndex].id) : null);
      }
      let ev = cachedOrganizedEvents.find(e => (e.event_id || e.id) == eventId);
      if (!ev) {
        ev = activeEventsList.find(e => (e.event_id || e.id) == eventId);
      }
      if (!ev) {
        try {
          const res = await API.getEventById(eventId);
          ev = res.event || res;
        } catch (_) {}
      }
      if (!ev) {
        showToast('Event details not found.');
        return;
      }

      document.getElementById('editEventId').value = ev.event_id || ev.id;
      document.getElementById('editTitle').value = ev.title || '';
      document.getElementById('editCategory').value = ev.category?.name || ev.category || 'Heritage';
      document.getElementById('editPrice').value = ev.price !== undefined ? ev.price : 0;

      // Format ISO dates to datetime-local
      const toLocalDt = (d) => {
        if (!d) return '';
        const dt = new Date(d);
        if (isNaN(dt.getTime())) return '';
        const pad = (n) => String(n).padStart(2, '0');
        return `${dt.getFullYear()}-${pad(dt.getMonth()+1)}-${pad(dt.getDate())}T${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
      };

      document.getElementById('editStartDateTime').value = toLocalDt(ev.start_datetime);
      document.getElementById('editEndDateTime').value = toLocalDt(ev.end_datetime);
      document.getElementById('editRegDeadline').value = toLocalDt(ev.registration_deadline);

      const confirmed = ev.registration_count || 0;
      document.getElementById('editCapacity').value = ev.capacity || 50;
      document.getElementById('editCapacity').min = Math.max(1, confirmed);
      document.getElementById('editCapacityHelper').textContent = confirmed > 0
        ? `Min capacity: ${confirmed} (cannot be lower than currently confirmed attendees)`
        : '';

      document.getElementById('editVenueName').value = ev.location?.venue_name || ev.venue || '';
      document.getElementById('editCity').value = ev.location?.city || ev.city || '';
      document.getElementById('editAddress').value = ev.location?.formatted_address || '';
      document.getElementById('editDescription').value = ev.description || '';

      const errBox = document.getElementById('editEventErrorMsg');
      if (errBox) { errBox.classList.add('hidden'); errBox.textContent = ''; }

      document.getElementById('modalEditEvent').classList.remove('hidden');
    }

    function closeEditEventModal() {
      document.getElementById('modalEditEvent').classList.add('hidden');
    }

    async function handleSaveEditEvent(event) {
      if (event) event.preventDefault();
      const errBox = document.getElementById('editEventErrorMsg');
      const eventId = document.getElementById('editEventId').value;
      const title = document.getElementById('editTitle').value.trim();
      const category = document.getElementById('editCategory').value;
      const price = parseFloat(document.getElementById('editPrice').value) || 0;
      const start = document.getElementById('editStartDateTime').value;
      const end = document.getElementById('editEndDateTime').value;
      const regDeadline = document.getElementById('editRegDeadline').value;
      const capacity = parseInt(document.getElementById('editCapacity').value, 10);
      const venueName = document.getElementById('editVenueName').value.trim();
      const city = document.getElementById('editCity').value.trim();
      const address = document.getElementById('editAddress').value.trim();
      const description = document.getElementById('editDescription').value.trim();

      if (!title || !start || !end || !venueName || !city || !description) {
        if (errBox) {
          errBox.classList.remove('hidden');
          errBox.textContent = 'Please fill in all required fields marked with *.';
        }
        return;
      }

      if (new Date(start) <= new Date()) {
        if (errBox) {
          errBox.classList.remove('hidden');
          errBox.textContent = 'Start date & time must be in the future (before event date).';
        }
        return;
      }

      if (new Date(end) <= new Date(start)) {
        if (errBox) {
          errBox.classList.remove('hidden');
          errBox.textContent = 'End date & time must be after the start date.';
        }
        return;
      }

      const saveBtn = document.getElementById('btnSaveEditEvent');
      if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving... ⏳'; }

      try {
        const payload = {
          title,
          category,
          price,
          start_datetime: new Date(start).toISOString(),
          end_datetime: new Date(end).toISOString(),
          registration_deadline: regDeadline ? new Date(regDeadline).toISOString() : null,
          capacity,
          venue_name: venueName,
          city,
          formatted_address: address,
          description
        };

        const res = await API.updateEvent(eventId, payload);
        showToast('✅ ' + (res.message || 'Event updated successfully! Attendees notified.'));
        closeEditEventModal();

        // Refresh views
        if (currentView === 'my-events') loadMyOrganizedEventsPage();
        if (currentView === 'home') loadHomeEvents();
        if (currentView === 'browse') renderBrowseCards();
        if (currentView === 'details') openEventDetailsById(eventId);
      } catch (err) {
        if (errBox) {
          errBox.classList.remove('hidden');
          errBox.textContent = err.message || 'Failed to update event.';
        }
      } finally {
        if (saveBtn) { saveBtn.disabled = false; saveBtn.textContent = 'Save Changes 💾'; }
      }
    }

    function promptCancelEvent(eventId) {
      if (!eventId) {
        eventId = window.currentDetailedEventId || (activeEventsList && activeEventsList[currentDetailIndex] ? (activeEventsList[currentDetailIndex].event_id || activeEventsList[currentDetailIndex].id) : null);
      }
      let ev = cachedOrganizedEvents.find(e => (e.event_id || e.id) == eventId);
      if (!ev) {
        ev = activeEventsList.find(e => (e.event_id || e.id) == eventId);
      }
      const title = ev ? ev.title : 'Event #' + eventId;
      document.getElementById('cancelEventTargetId').value = eventId;
      document.getElementById('cancelEventPromptTitle').textContent = `"${title}"`;
      document.getElementById('modalCancelEvent').classList.remove('hidden');
    }

    function closeCancelEventModal() {
      document.getElementById('modalCancelEvent').classList.add('hidden');
    }

    async function confirmCancelEvent() {
      const eventId = document.getElementById('cancelEventTargetId').value;
      if (!eventId) return;

      const btn = document.getElementById('btnConfirmCancelEvent');
      if (btn) { btn.disabled = true; btn.textContent = 'Cancelling & Refunding... ⏳'; }

      try {
        const res = await API.cancelEvent(eventId);
        closeCancelEventModal();
        showToast('🛡️ ' + (res.message || 'Event cancelled and 100% full refunds issued!'));

        // Refresh views
        if (currentView === 'my-events') loadMyOrganizedEventsPage();
        if (currentView === 'home') loadHomeEvents();
        if (currentView === 'browse') renderBrowseCards();
        if (currentView === 'revenue') loadOrganizerRevenuePage();
        if (currentView === 'details') openEventDetailsById(eventId);
      } catch (err) {
        showToast('❌ ' + (err.message || 'Could not cancel event.'));
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = 'Yes, Cancel Event & Issue Full Refunds'; }
      }
    }

    function initThemeSystem() {
      // By default on page load or refresh, dynamically follow the real-world local clock:
      // Day from 6:00 AM to 7:00 PM, Night from 7:00 PM to 6:00 AM.
      try {
        localStorage.removeItem('meetior_theme_pref'); // Wipe any stale night lock from previous sessions
      } catch (_) {}
      currentThemeMode = 'auto';
      applyTheme();
      // Automatic re-check every minute so day/night transitions smoothly with local time
      setInterval(() => {
        if (currentThemeMode === 'auto') {
          applyTheme();
        }
      }, 60000);
    }
    initThemeSystem();

    // ============================================================================
    // TOAST NOTIFICATIONS
    // ============================================================================
    let toastTimeout = null;
    function showToast(message) {
      const toast = document.getElementById('toastBox');
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('show');
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }

    // ============================================================================
    // COVER IMAGE PREVIEW & CREATE EVENT HELPERS
    // ============================================================================
    function previewCoverImage(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (file.size > 2 * 1024 * 1024) {
        showToast('Image size must be under 2MB.');
        event.target.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        uploadedCoverDataUrl = e.target.result;
        const img = document.getElementById('cePreviewImg');
        const prompt = document.getElementById('ceUploadPrompt');
        if (img) {
          img.src = e.target.result;
          img.classList.remove('hidden');
          img.style.display = 'block';
          img.style.maxHeight = '140px';
          img.style.objectFit = 'cover';
          img.style.width = '100%';
        }
        if (prompt) prompt.style.display = 'none';
      };
      reader.readAsDataURL(file);
    }

    function updateCharCount() {
      const desc = document.getElementById('ceDesc');
      const note = document.getElementById('ceCharNote');
      if (desc && note) {
        const len = desc.value.length;
        note.textContent = `${len} / 2000 characters`;
      }
    }

    let cePincodeTimer = null;
    function handleCePincode(pin) {
      clearTimeout(cePincodeTimer);
      const cleanPin = (pin || '').trim();
      if (cleanPin.length !== 6 || !/^\d{6}$/.test(cleanPin)) return;

      cePincodeTimer = setTimeout(async () => {
        initCreateEventMap();
        showToast(`🔍 Looking up PIN ${cleanPin}...`);

        let resolvedCity = '';
        let resolvedDistrict = '';
        let resolvedState = '';

        try {
          const res = await API.lookupPincode(cleanPin);
          if (res && res.success) {
            resolvedState = res.state || '';
            resolvedDistrict = res.district || '';
            resolvedCity = res.city || res.district || '';

            if (resolvedState) setCeState(resolvedState);
            const distEl = document.getElementById('ceDistrictInput');
            if (distEl && resolvedDistrict) distEl.value = resolvedDistrict;
            const cityEl = document.getElementById('ceCityInput');
            if (cityEl && resolvedCity) cityEl.value = resolvedCity;
          }
        } catch (_) {}

        // Tier 1: Check known landmarks with this exact PIN code
        const matchedLandmark = KNOWN_LANDMARKS.find(l => l.pincode === cleanPin);
        if (matchedLandmark) {
          if (ceMap) {
            ceMap.flyTo([matchedLandmark.lat, matchedLandmark.lng], 15, { duration: 0.8 });
          }
          setCreateEventPin(matchedLandmark.lat, matchedLandmark.lng, false, cleanPin);
          
          const ceLoc = document.getElementById('ceLocation');
          const ceCity = document.getElementById('ceCityInput');
          const ceDist = document.getElementById('ceDistrictInput');
          
          if (ceCity) ceCity.value = matchedLandmark.city;
          if (ceDist) ceDist.value = matchedLandmark.district;
          if (matchedLandmark.state) setCeState(matchedLandmark.state);

          if (ceLoc) {
            const curLoc = (ceLoc.value || '').toLowerCase();
            const lmCity = matchedLandmark.city.toLowerCase();
            if (!ceLoc.value || !curLoc.includes(lmCity)) {
              ceLoc.value = matchedLandmark.name;
            }
          }

          const searchInput = document.getElementById('ceMapSearchInput');
          if (searchInput) searchInput.value = `${cleanPin} - ${matchedLandmark.name}`;
          showToast(`📍 Map moved to ${matchedLandmark.name} (${cleanPin})`);
          return;
        }

        // Tier 2: Search exact Indian postal code via OpenStreetMap Nominatim
        try {
          const osmRes = await fetch(`https://nominatim.openstreetmap.org/search?format=json&postalcode=${cleanPin}&country=India`);
          const results = await osmRes.json();
          if (results && results.length > 0) {
            const first = results[0];
            const lat = parseFloat(first.lat);
            const lng = parseFloat(first.lon);
            if (ceMap) {
              ceMap.flyTo([lat, lng], 15, { duration: 0.8 });
            }
            setCreateEventPin(lat, lng, false, cleanPin);
            if (resolvedCity) {
              const cityEl = document.getElementById('ceCityInput');
              if (cityEl) cityEl.value = resolvedCity;
            }
            if (resolvedDistrict) {
              const distEl = document.getElementById('ceDistrictInput');
              if (distEl) distEl.value = resolvedDistrict;
            }
            if (resolvedState) {
              setCeState(resolvedState);
            }
            const searchInput = document.getElementById('ceMapSearchInput');
            if (searchInput) searchInput.value = `${cleanPin} - ${resolvedCity || resolvedDistrict || 'India'}`;
            const placeLabel = resolvedCity || resolvedDistrict || `PIN ${cleanPin}`;
            showToast(`📍 Map centered on ${placeLabel} (${cleanPin})`);
            return;
          }
        } catch (_) {}

        // Tier 3: Fallback using resolved city and district
        if (resolvedCity || resolvedDistrict) {
          const query = `${resolvedCity || resolvedDistrict}, ${resolvedState || 'India'}`;
          searchLocationOnMap(query);
          showToast(`📍 Map moved near ${resolvedCity || resolvedDistrict} for PIN ${cleanPin}`);
        }
      }, 350);
    }

    function handleCeStateChange(stateName) {
      const distEl = document.getElementById('ceDistrictInput');
      const cityEl = document.getElementById('ceCityInput');
      if (distEl && !distEl.value) distEl.value = stateName;
      if (cityEl && !cityEl.value) cityEl.value = stateName;
    }

    function setCeState(stateName) {
      const stateEl = document.getElementById('ceStateSelect');
      if (!stateEl || !stateName) return;
      let target = String(stateName).trim();
      const lower = target.toLowerCase();
      if (lower.includes('delhi')) target = 'Delhi';
      else if (lower.includes('gujarat')) target = 'Gujarat';
      else if (lower.includes('maharashtra')) target = 'Maharashtra';
      else if (lower.includes('karnataka')) target = 'Karnataka';
      else if (lower.includes('rajasthan')) target = 'Rajasthan';
      else if (lower.includes('telangana')) target = 'Telangana';
      else if (lower.includes('uttar pradesh') || lower.includes('up')) target = 'Uttar Pradesh';
      else if (lower.includes('haryana')) target = 'Haryana';
      else if (lower.includes('tamil nadu')) target = 'Tamil Nadu';
      else if (lower.includes('west bengal')) target = 'West Bengal';
      else if (lower.includes('madhya pradesh') || lower.includes('mp')) target = 'Madhya Pradesh';
      else if (lower.includes('kerala')) target = 'Kerala';
      else if (lower.includes('punjab')) target = 'Punjab';
      else if (lower.includes('goa')) target = 'Goa';
      else if (lower.includes('andhra')) target = 'Andhra Pradesh';
      else if (lower.includes('bihar')) target = 'Bihar';
      else if (lower.includes('odisha')) target = 'Odisha';
      else if (lower.includes('assam')) target = 'Assam';
      else if (lower.includes('chandigarh')) target = 'Chandigarh';
      else if (lower.includes('uttarakhand')) target = 'Uttarakhand';
      else if (lower.includes('himachal')) target = 'Himachal Pradesh';
      else if (lower.includes('jharkhand')) target = 'Jharkhand';
      else if (lower.includes('chhattisgarh')) target = 'Chhattisgarh';
      else if (lower.includes('kashmir')) target = 'Jammu and Kashmir';

      let foundIndex = -1;
      for (let i = 0; i < stateEl.options.length; i++) {
        if (stateEl.options[i].value.toLowerCase() === target.toLowerCase()) {
          foundIndex = i;
          break;
        }
      }

      if (foundIndex === -1) {
        const opt = document.createElement('option');
        opt.value = target;
        opt.textContent = target;
        stateEl.appendChild(opt);
        stateEl.value = target;
      } else {
        stateEl.selectedIndex = foundIndex;
      }
    }

    const CITY_TO_STATE_MAP = {
      'ahmedabad': 'Gujarat', 'gandhinagar': 'Gujarat', 'surat': 'Gujarat', 'vadodara': 'Gujarat', 'rajkot': 'Gujarat', 'bhavnagar': 'Gujarat', 'jamnagar': 'Gujarat', 'junagadh': 'Gujarat', 'anand': 'Gujarat', 'navsari': 'Gujarat', 'kutch': 'Gujarat', 'bhuj': 'Gujarat', 'koba': 'Gujarat', 'adalaj': 'Gujarat',
      'delhi': 'Delhi', 'new delhi': 'Delhi', 'noida': 'Uttar Pradesh', 'greater noida': 'Uttar Pradesh', 'ghaziabad': 'Uttar Pradesh', 'gurgaon': 'Haryana', 'gurugram': 'Haryana', 'faridabad': 'Haryana',
      'mumbai': 'Maharashtra', 'pune': 'Maharashtra', 'nagpur': 'Maharashtra', 'thane': 'Maharashtra', 'navi mumbai': 'Maharashtra', 'nashik': 'Maharashtra',
      'bengaluru': 'Karnataka', 'bangalore': 'Karnataka', 'mysuru': 'Karnataka', 'mysore': 'Karnataka', 'hubli': 'Karnataka', 'mangalore': 'Karnataka',
      'hyderabad': 'Telangana', 'secunderabad': 'Telangana',
      'jaipur': 'Rajasthan', 'udaipur': 'Rajasthan', 'jodhpur': 'Rajasthan', 'kota': 'Rajasthan',
      'chennai': 'Tamil Nadu', 'coimbatore': 'Tamil Nadu',
      'kolkata': 'West Bengal', 'howrah': 'West Bengal',
      'chandigarh': 'Chandigarh', 'panaji': 'Goa',
      'lucknow': 'Uttar Pradesh', 'kanpur': 'Uttar Pradesh', 'varanasi': 'Uttar Pradesh',
      'bhopal': 'Madhya Pradesh', 'indore': 'Madhya Pradesh',
      'patna': 'Bihar', 'ranchi': 'Jharkhand', 'bhubaneswar': 'Odisha',
      'kochi': 'Kerala', 'thiruvananthapuram': 'Kerala', 'guwahati': 'Assam',
      'imphal': 'Manipur', 'leh': 'Ladakh', 'kavaratti': 'Lakshadweep', 'port blair': 'Andaman and Nicobar Islands'
    };

    const CITY_DEFAULT_PINS = {
      'ahmedabad': '380001', 'gandhinagar': '382010', 'surat': '395001', 'vadodara': '390001', 'rajkot': '360001',
      'delhi': '110001', 'new delhi': '110001', 'noida': '201301', 'greater noida': '201310', 'gurugram': '122001', 'gurgaon': '122001', 'faridabad': '121001', 'ghaziabad': '201001',
      'mumbai': '400001', 'pune': '411001', 'thane': '400601', 'navi mumbai': '400703',
      'bengaluru': '560001', 'bangalore': '560001', 'hyderabad': '500001', 'chennai': '600001', 'kolkata': '700001',
      'jaipur': '302001', 'lucknow': '226001', 'bhopal': '462001', 'indore': '452001', 'chandigarh': '160017', 'patna': '800001'
    };

    const NEARBY_CITY_HUBS = {
      // NCR / Delhi Region
      'noida': { hub: 'Delhi', distanceText: '20 km away in New Delhi / NCR' },
      'greater noida': { hub: 'Delhi', distanceText: '30 km away in New Delhi / NCR' },
      'gurgaon': { hub: 'Delhi', distanceText: '25 km away in New Delhi / NCR' },
      'gurugram': { hub: 'Delhi', distanceText: '25 km away in New Delhi / NCR' },
      'faridabad': { hub: 'Delhi', distanceText: '28 km away in New Delhi / NCR' },
      'ghaziabad': { hub: 'Delhi', distanceText: '22 km away in New Delhi / NCR' },
      'new delhi': { hub: 'Delhi', distanceText: 'in New Delhi' },

      // Mumbai / MMR Region
      'thane': { hub: 'Mumbai', distanceText: '22 km away in Mumbai MMR' },
      'navi mumbai': { hub: 'Mumbai', distanceText: '25 km away in Mumbai MMR' },
      'kalyan': { hub: 'Mumbai', distanceText: '40 km away in Mumbai MMR' },
      'dombivli': { hub: 'Mumbai', distanceText: '38 km away in Mumbai MMR' },
      'vasai': { hub: 'Mumbai', distanceText: '45 km away in Mumbai MMR' },
      'virar': { hub: 'Mumbai', distanceText: '50 km away in Mumbai MMR' },

      // Gujarat Region
      'koba': { hub: 'Gandhinagar', distanceText: '8 km away in Gandhinagar / Ahmedabad' },
      'adalaj': { hub: 'Gandhinagar', distanceText: '6 km away in Gandhinagar' },
      'pethapur': { hub: 'Gandhinagar', distanceText: '10 km away in Gandhinagar' },
      'sanand': { hub: 'Ahmedabad', distanceText: '22 km away in Ahmedabad' },
      'bavla': { hub: 'Ahmedabad', distanceText: '28 km away in Ahmedabad' },
      'kalol': { hub: 'Ahmedabad', distanceText: '25 km away in Ahmedabad' },
      'navsari': { hub: 'Surat', distanceText: '30 km away in Surat' },
      'bardoli': { hub: 'Surat', distanceText: '34 km away in Surat' },

      // Bengaluru Region
      'whitefield': { hub: 'Bengaluru', distanceText: '18 km away in Bengaluru' },
      'electronic city': { hub: 'Bengaluru', distanceText: '20 km away in Bengaluru' },
      'yelahanka': { hub: 'Bengaluru', distanceText: '15 km away in Bengaluru' },
      'mysuru': { hub: 'Bengaluru', distanceText: '140 km away in Karnataka' },
      'mysore': { hub: 'Bengaluru', distanceText: '140 km away in Karnataka' },

      // Pune Region
      'pcmc': { hub: 'Pune', distanceText: '15 km away in Pune' },
      'pimpri': { hub: 'Pune', distanceText: '15 km away in Pune' },
      'chinchwad': { hub: 'Pune', distanceText: '18 km away in Pune' }
    };

    function handleCeCityInput(cityName) {
      if (!cityName) return;
      const c = cityName.trim().toLowerCase();
      if (CITY_TO_STATE_MAP[c]) {
        setCeState(CITY_TO_STATE_MAP[c]);
        return;
      }
      for (const [k, v] of Object.entries(CITY_TO_STATE_MAP)) {
        if (c.includes(k) || k.includes(c)) {
          setCeState(v);
          return;
        }
      }
    }

    // ============================================================================
    // INTERACTIVE MAP CONTROLS & LOCATION PICKER (LEAFLET + NOMINATIM)
    // ============================================================================
    let ceMap = null;
    let ceMarker = null;
    let detailMap = null;
    let detailMarker = null;

    const KNOWN_LANDMARKS = [
      { key: 'sabarmati_promenade', name: 'Sabarmati Riverfront Promenade, West Bank', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380009', lat: 23.036500, lng: 72.569500 },
      { key: 'sabarmati_event_centre', name: 'Sabarmati Riverfront Event Centre, West Bank', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380007', lat: 23.018500, lng: 72.571400 },
      { key: 'kankaria_gate1', name: 'Kankaria Lakefront Gate 1, Maninagar', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380028', lat: 22.997800, lng: 72.603300 },
      { key: 'natarani', name: 'Natarani Amphitheatre, Usmanpura', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380013', lat: 23.048300, lng: 72.570200 },
      { key: 'swaminarayan_gate', name: 'Kalupur Heritage Pols / Swaminarayan Gate', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380001', lat: 23.031500, lng: 72.596000 },
      { key: 'vastrapur_lake', name: 'Vastrapur Lake Open Air Amphitheatre', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380015', lat: 23.038100, lng: 72.551200 },
      { key: 'sindhubhavan', name: 'Sindhu Bhavan Road Cultural Grounds, Bodakdev', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380054', lat: 23.043500, lng: 72.502800 },
      { key: 'sabarmati_ashram', name: 'Sabarmati Ashram Grounds, Ashram Road', city: 'Ahmedabad', district: 'Ahmedabad', state: 'Gujarat', pincode: '380027', lat: 23.060500, lng: 72.580100 },
      { key: 'adalaj_stepwell', name: 'Adalaj Stepwell Cultural Plaza', city: 'Gandhinagar', district: 'Gandhinagar', state: 'Gujarat', pincode: '382421', lat: 23.166700, lng: 72.580000 },
      { key: 'koba_circle', name: 'Koba Circle Garden Grounds, PDPU Road', city: 'Gandhinagar', district: 'Gandhinagar', state: 'Gujarat', pincode: '382426', lat: 23.143200, lng: 72.637500 },
      { key: 'tapi_riverfront', name: 'Tapi Riverfront Walkway, Athwa Lines', city: 'Surat', district: 'Surat', state: 'Gujarat', pincode: '395007', lat: 21.195900, lng: 72.793300 },
      { key: 'dumas_promenade', name: 'Dumas Beach Road Promenade', city: 'Surat', district: 'Surat', state: 'Gujarat', pincode: '395007', lat: 21.074200, lng: 72.716100 },
      { key: 'siec_sarsana', name: 'Surat International Exhibition Centre, Sarsana', city: 'Surat', district: 'Surat', state: 'Gujarat', pincode: '395007', lat: 21.162200, lng: 72.774400 },
      { key: 'delhi_cp', name: 'Connaught Place Central Park, New Delhi', city: 'Delhi', district: 'New Delhi', state: 'Delhi', pincode: '110001', lat: 28.631500, lng: 77.216700 },
      { key: 'delhi_chandni_chowk', name: 'Chandni Chowk, Old Delhi', city: 'Delhi', district: 'Central Delhi', state: 'Delhi', pincode: '110006', lat: 28.650600, lng: 77.230300 },
      { key: 'delhi_hauzkhas', name: 'Hauz Khas Village & Deer Park, New Delhi', city: 'Delhi', district: 'South Delhi', state: 'Delhi', pincode: '110016', lat: 28.553500, lng: 77.194400 },
      { key: 'delhi_lodhi', name: 'Lodhi Art District & India Habitat Centre', city: 'Delhi', district: 'South Delhi', state: 'Delhi', pincode: '110003', lat: 28.588800, lng: 77.225500 },
      { key: 'mumbai_marinedrive', name: 'Marine Drive Promenade, Nariman Point', city: 'Mumbai', district: 'Mumbai City', state: 'Maharashtra', pincode: '400021', lat: 18.943800, lng: 72.823100 },
      { key: 'mumbai_bandstand', name: 'Bandra Bandstand Amphitheatre, Bandra West', city: 'Mumbai', district: 'Mumbai Suburban', state: 'Maharashtra', pincode: '400050', lat: 19.043400, lng: 72.819700 },
      { key: 'bengaluru_cubbon', name: 'Cubbon Park Bandstand, Central Bengaluru', city: 'Bengaluru', district: 'Bengaluru Urban', state: 'Karnataka', pincode: '560001', lat: 12.976300, lng: 77.592900 }
    ];

    function initCreateEventMap() {
      if (!window.L) return;
      const mapContainer = document.getElementById('ceLeafletMap');
      if (!mapContainer) return;

      if (!ceMap) {
        const defaultLat = parseFloat(document.getElementById('ceLatitude')?.value) || 23.036500;
        const defaultLng = parseFloat(document.getElementById('ceLongitude')?.value) || 72.569500;

        ceMap = window.L.map('ceLeafletMap', {
          center: [defaultLat, defaultLng],
          zoom: 14,
          zoomControl: true,
          scrollWheelZoom: true
        });

        window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap'
        }).addTo(ceMap);

        ceMarker = window.L.marker([defaultLat, defaultLng], {
          draggable: true
        }).addTo(ceMap);

        ceMarker.bindPopup('<b>📍 Event Location Pin</b><br>Click anywhere on map or drag to set venue').openPopup();

        // Click anywhere on map to move pin
        ceMap.on('click', function(e) {
          setCreateEventPin(e.latlng.lat, e.latlng.lng, true);
        });

        // Drag marker to adjust pin
        ceMarker.on('dragend', function(e) {
          const pos = e.target.getLatLng();
          setCreateEventPin(pos.lat, pos.lng, true);
        });
      }

      setTimeout(() => {
        if (ceMap) ceMap.invalidateSize();
      }, 200);
    }

    function setCreateEventPin(lat, lng, doReverseLookup = false, customPin = null) {
      if (!ceMarker || !ceMap) return;

      ceMarker.setLatLng([lat, lng]);

      // Set hidden inputs for form submission
      const ceLat = document.getElementById('ceLatitude');
      const ceLng = document.getElementById('ceLongitude');
      if (ceLat) ceLat.value = lat.toFixed(6);
      if (ceLng) ceLng.value = lng.toFixed(6);

      // Check distance to known landmarks first (within ~500m)
      let matchedLandmark = null;
      for (const lm of KNOWN_LANDMARKS) {
        const dLat = Math.abs(lm.lat - lat);
        const dLng = Math.abs(lm.lng - lng);
        if (dLat < 0.005 && dLng < 0.005) {
          matchedLandmark = lm;
          break;
        }
      }

      const ceLoc = document.getElementById('ceLocation');
      const ceCity = document.getElementById('ceCityInput');
      const ceDist = document.getElementById('ceDistrictInput');
      const cePin = document.getElementById('cePincode');
      const ceHint = document.getElementById('ceMapPinHint');
      const extLink = document.getElementById('ceMapExternalPreviewLink');

      if (matchedLandmark) {
        if (ceLoc) ceLoc.value = matchedLandmark.name;
        if (ceCity) ceCity.value = matchedLandmark.city;
        if (ceDist) ceDist.value = matchedLandmark.district;
        if (cePin) cePin.value = customPin || matchedLandmark.pincode;
        if (matchedLandmark.state) setCeState(matchedLandmark.state);
        else if (matchedLandmark.city) handleCeCityInput(matchedLandmark.city);

        ceMarker.bindPopup(`<b>📍 ${escapeHtml(matchedLandmark.name)}</b><br><small>${escapeHtml(matchedLandmark.city)}</small>`).openPopup();
        if (ceHint) {
          ceHint.innerHTML = `📍 <strong>Pinned at:</strong> ${escapeHtml(matchedLandmark.name)} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
        }
        showToast(`📍 Selected landmark: ${matchedLandmark.name}`);
      } else {
        ceMarker.bindPopup(`<b>📍 Location Selected</b><br><small>${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E</small>`).openPopup();
        if (ceHint) {
          ceHint.innerHTML = `📍 <strong>Pinned at:</strong> Map Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
        }
        showToast(`📍 Pin placed at: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);

        if (customPin && cePin) {
          cePin.value = customPin;
        }

        // Perform reverse geocoding via Nominatim
        if (doReverseLookup) {
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`, {
            headers: { 'Accept-Language': 'en' }
          }).then(r => r.json()).then(data => {
            if (data && data.address) {
              const a = data.address;
              const road = a.road || a.pedestrian || a.suburb || a.neighbourhood || '';
              const city = a.city || a.town || a.village || a.county || 'Ahmedabad';
              const district = a.state_district || city;
              const pincode = a.postcode || '';

              if (ceLoc) {
                ceLoc.value = road ? `${road}, ${city}` : `${city} Location`;
              }
              if (ceCity) ceCity.value = city;
              if (ceDist) ceDist.value = district;
              if (cePin && pincode && !customPin) cePin.value = pincode;
              if (a.state) {
                setCeState(a.state);
              } else if (city) {
                handleCeCityInput(city);
              }

              if (ceHint) {
                ceHint.innerHTML = `📍 <strong>Pinned at:</strong> ${escapeHtml(road || city)} (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
              }
              ceMarker.bindPopup(`<b>📍 ${road || city}</b><br><small>${district}</small>`).openPopup();
            }
          }).catch(() => {});
        }
      }

      if (extLink) {
        extLink.href = `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}`;
      }
    }

    function jumpMapToPreset(presetKey) {
      initCreateEventMap();
      const lm = KNOWN_LANDMARKS.find(k => k.key === presetKey);
      if (!lm) return;
      if (ceMap) {
        ceMap.flyTo([lm.lat, lm.lng], 15, { duration: 0.8 });
      }
      setCreateEventPin(lm.lat, lm.lng, false, lm.pincode);
      if (lm.state) setCeState(lm.state);
      else if (lm.city) handleCeCityInput(lm.city);
    }

    function searchLocationOnMap(query) {
      initCreateEventMap();
      const q = (query || '').trim();
      if (!q) return;

      const qLower = q.toLowerCase();

      // 1. Check local landmarks (bidirectional & keyword matching)
      const lk = KNOWN_LANDMARKS.find(l => {
        const nameLower = l.name.toLowerCase();
        const cityLower = l.city.toLowerCase();
        if (qLower.includes(nameLower) || nameLower.includes(qLower)) return true;
        if (l.key && qLower.includes(l.key.replace('_', ' '))) return true;
        // Check partial venue matches
        if ((qLower.includes('kalupur') || qLower.includes('pols') || qLower.includes('manek chowk')) && l.key === 'swaminarayan_gate') return true;
        if (qLower.includes('chandni chowk') && l.key === 'delhi_chandni_chowk') return true;
        if ((qLower.includes('connaught') || qLower.includes(' cp ') || qLower.includes('central park')) && l.key === 'delhi_cp') return true;
        if (qLower.includes('hauz khas') && l.key === 'delhi_hauzkhas') return true;
        if (qLower.includes('lodhi') && l.key === 'delhi_lodhi') return true;
        if (qLower.includes('marine drive') && l.key === 'mumbai_marinedrive') return true;
        if (qLower.includes('bandstand') && l.key === 'mumbai_bandstand') return true;
        if (qLower.includes('cubbon') && l.key === 'bengaluru_cubbon') return true;
        if (qLower.includes('vastrapur') && l.key === 'vastrapur_lake') return true;
        if (qLower.includes('kankaria') && l.key === 'kankaria_gate1') return true;
        if (qLower.includes('riverfront') && l.key === 'sabarmati_promenade') return true;
        if (qLower.includes('natarani') && l.key === 'natarani') return true;
        if (qLower.includes('adalaj') && l.key === 'adalaj_stepwell') return true;
        if (qLower.includes('koba') && l.key === 'koba_circle') return true;
        if (qLower.includes('tapi') && l.key === 'tapi_riverfront') return true;
        if (qLower.includes('dumas') && l.key === 'dumas_promenade') return true;
        return false;
      });

      if (lk) {
        jumpMapToPreset(lk.key);
        return;
      }

      // 2. Query Nominatim (search across all of India)
      showToast(`Searching "${q}" on map... 🔍`);
      const searchTarget = qLower.includes('india') ? q : `${q}, India`;

      fetch(`https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&q=${encodeURIComponent(searchTarget)}`)
        .then(r => r.json())
        .then(results => {
          if (results && results.length > 0) {
            const first = results[0];
            const lat = parseFloat(first.lat);
            const lng = parseFloat(first.lon);
            if (ceMap) {
              ceMap.flyTo([lat, lng], 15, { duration: 0.8 });
            }
            setCreateEventPin(lat, lng, true);
            showToast(`Found: ${first.display_name.slice(0, 36)}... 📍`);
          } else {
            showToast(`Location "${q}" not found. Click map to place pin manually.`);
          }
        }).catch(() => {
          showToast(`Location "${q}" not found. Click map to place pin.`);
        });
    }

    function detectOrganizerGpsLocation() {
      initCreateEventMap();
      if (!navigator.geolocation) {
        showToast('Geolocation is not supported by your browser.');
        return;
      }
      showToast('Detecting current GPS location... 📍');
      navigator.geolocation.getCurrentPosition(
        pos => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          if (ceMap) {
            ceMap.flyTo([lat, lng], 15, { duration: 0.8 });
          }
          setCreateEventPin(lat, lng, true);
          showToast(`📍 GPS position found: ${lat.toFixed(4)}, ${lng.toFixed(4)}! Pin attached.`);
        },
        err => {
          showToast(`GPS detection unavailable (${err.message}). Click map to select location.`);
        },
        { timeout: 10000, enableHighAccuracy: true }
      );
    }

    function handleCeLocationInput(val) {
      const v = (val || '').toLowerCase();
      const lk = KNOWN_LANDMARKS.find(l => l.name.toLowerCase().includes(v) || v.includes(l.key.split('_')[0]));
      if (lk) {
        jumpMapToPreset(lk.key);
      }
    }

    function copyEventCoordinates() {
      const coordsEl = document.getElementById('detailMapCoords');
      if (coordsEl && coordsEl.dataset.lat) {
        const text = `${coordsEl.dataset.lat}, ${coordsEl.dataset.lng}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            showToast(`📋 Copied venue coordinates: ${text}`);
          }).catch(() => {
            showToast(`📍 Venue Coordinates: ${text}`);
          });
        } else {
          showToast(`📍 Venue Coordinates: ${text}`);
        }
      }
    }

    function initDetailMap(lat, lng, title, venueName) {
      const mapContainer = document.getElementById('detailLeafletMap');
      const mapIframe = document.getElementById('detailMapIframe');

      if (!window.L || !mapContainer) {
        if (mapIframe) {
          mapIframe.style.display = 'block';
          const bboxDeltaLat = 0.007;
          const bboxDeltaLng = 0.010;
          const minLng = (lng - bboxDeltaLng).toFixed(6);
          const minLat = (lat - bboxDeltaLat).toFixed(6);
          const maxLng = (lng + bboxDeltaLng).toFixed(6);
          const maxLat = (lat + bboxDeltaLat).toFixed(6);
          mapIframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
        }
        return;
      }

      if (mapIframe) mapIframe.style.display = 'none';

      if (!detailMap) {
        detailMap = window.L.map('detailLeafletMap', {
          center: [lat, lng],
          zoom: 15,
          zoomControl: true,
          scrollWheelZoom: false
        });
        window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '© OpenStreetMap'
        }).addTo(detailMap);

        detailMarker = window.L.marker([lat, lng]).addTo(detailMap);
      } else {
        detailMap.setView([lat, lng], 15);
        detailMarker.setLatLng([lat, lng]);
      }

      detailMarker.bindPopup(`<b>📍 ${venueName || title || 'Event Venue'}</b><br><small>${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E</small>`).openPopup();
      setTimeout(() => {
        if (detailMap) detailMap.invalidateSize();
      }, 150);
    }

    // ============================================================================
    // REAL-TIME LIVE VALIDATION FUNCTIONS FOR REGISTER PAGE
    // ============================================================================
    function setFieldValidationUI(inputId, errorId, isValid) {
      const inputEl = document.getElementById(inputId);
      const errEl = document.getElementById(errorId);
      if (inputEl) {
        inputEl.classList.toggle('error', !isValid);
        inputEl.classList.toggle('valid', isValid);
      }
      if (errEl) {
        errEl.classList.toggle('visible', !isValid);
      }
      return isValid;
    }

    function validateNameLive() {
      const val = document.getElementById('regName').value.trim();
      const isValid = /^[A-Za-z\s]{2,100}$/.test(val);
      return setFieldValidationUI('regName', 'errName', isValid);
    }

    function validateEmailLive() {
      const val = document.getElementById('regEmail').value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      return setFieldValidationUI('regEmail', 'errEmail', isValid);
    }

    function validatePhoneLive() {
      const el = document.getElementById('regPhone');
      if (!el) return true;
      const val = el.value.trim();
      const isValid = /^[6-9]\d{9}$/.test(val);
      return setFieldValidationUI('regPhone', 'errPhone', isValid);
    }

    function validatePasswordLive() {
      const val = document.getElementById('regPass').value;
      // At least 8 chars, 1 uppercase, 1 lowercase, 1 digit
      const isValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(val);
      setFieldValidationUI('regPass', 'errPass', isValid);
      // Also re-check Confirm Password automatically whenever Password changes
      if (document.getElementById('regConfirm').value !== 'Does not match Password.') {
        validateConfirmLive();
      }
      return isValid;
    }

    function validateConfirmLive() {
      const passVal = document.getElementById('regPass').value;
      const confirmVal = document.getElementById('regConfirm').value;
      const isValid = confirmVal.length > 0 &&
                      confirmVal !== 'Does not match Password.' &&
                      confirmVal === passVal;
      return setFieldValidationUI('regConfirm', 'errConfirm', isValid);
    }

    function selectRegRole(role) {
      selectedRegRole = role;
      const attCard = document.getElementById('roleCardAttendee');
      const orgCard = document.getElementById('roleCardOrganizer');

      attCard.classList.remove('selected-error', 'selected-valid');
      orgCard.classList.remove('selected-error', 'selected-valid');

      if (role === 'Attendee') {
        attCard.classList.add('selected-valid');
      } else if (role === 'Organizer') {
        orgCard.classList.add('selected-valid');
      }

      document.getElementById('errRole').classList.remove('visible');
    }

    function validateCityLive() {
      const cityEl = document.getElementById('regCityInput') || document.getElementById('regCity');
      const cityVal = cityEl ? cityEl.value : '';
      const isValid = Boolean(cityVal && cityVal.trim().length >= 2);
      return setFieldValidationUI(cityEl ? cityEl.id : 'regCityInput', 'errCity', isValid);
    }

    function validateDistrictLive() {
      return true;
    }

    function showMockupErrorState() {
      selectedRegRole = null;
      document.getElementById('regName').value = '';
      document.getElementById('regEmail').value = 'invalid_email@';
      document.getElementById('regPass').type = 'password';
      document.getElementById('regPass').value = 'weakpass';
      document.getElementById('eyeIconRegPass').innerHTML = EYE_OPEN_SVG;

      const confirmEl = document.getElementById('regConfirm');
      confirmEl.type = 'text';
      confirmEl.value = 'Does not match Password.';
      document.getElementById('eyeIconRegConfirm').innerHTML = EYE_CLOSED_SVG;

      const phoneEl = document.getElementById('regPhone');
      if (phoneEl) {
        phoneEl.value = '12345'; // Invalid demo phone number (< 10 digits)
        phoneEl.classList.remove('valid');
        phoneEl.classList.add('error');
      }

      const cityEl = document.getElementById('regCityInput') || document.getElementById('regCity');
      if (cityEl) cityEl.value = '';

      ['regName', 'regConfirm'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.classList.remove('valid'); el.classList.add('error'); }
      });
      if (cityEl) { cityEl.classList.remove('valid'); cityEl.classList.add('error'); }
      ['regEmail', 'regPass'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('valid', 'error');
      });

      const attCard = document.getElementById('roleCardAttendee');
      const orgCard = document.getElementById('roleCardOrganizer');
      attCard.classList.remove('selected-valid');
      attCard.classList.add('selected-error');
      orgCard.classList.remove('selected-valid', 'selected-error');

      ['errName', 'errEmail', 'errPass', 'errConfirm', 'errRole', 'errCity', 'errPhone'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('visible');
      });
    }

    

    // ============================================================================
    // NAVIGATION & OTHER VIEWS
    // ============================================================================
    
    // ============================================================================
    // FULL-STACK API SERVICE LAYER
    const API_BASE = (window.location.protocol === 'file:')
      ? 'http://localhost:5000'
      : '';

    function getAuthToken() {
      return localStorage.getItem('meetior_token');
    }

    function setAuthToken(token) {
      if (token) localStorage.setItem('meetior_token', token);
      else localStorage.removeItem('meetior_token');
    }

    // Strict 2.5s timeout prevents any browser freezing or hanging
    async function apiFetch(endpoint, options = {}) {
      const url = `${API_BASE}${endpoint}`;
      const token = getAuthToken();
      const headers = { ...options.headers };

      if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
      }
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), endpoint.startsWith('/api/admin/') ? 15000 : 10000);

      try {
        const res = await fetch(url, { ...options, headers, signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.message || `Request failed (${res.status})`);
        }
        return data;
      } catch (err) {
        clearTimeout(timeoutId);
        console.warn('apiFetch fallback for', endpoint, ':', err.message);
        throw err;
      }
    }

    const API = {
      register: (payload) => apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
      login: (payload) => apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
      getMe: () => apiFetch('/api/auth/me'),
      updateProfile: (payload) => apiFetch('/api/auth/profile', { method: 'PATCH', body: JSON.stringify(payload) }),
      logout: () => apiFetch('/api/auth/logout', { method: 'POST' }),

      getEvents: (params = {}) => {
        const qs = new URLSearchParams(params).toString();
        return apiFetch(`/api/events${qs ? '?' + qs : ''}`);
      },
      getEventById: (id) => apiFetch(`/api/events/${id}`),
      createEvent: (formData) => apiFetch('/api/events', { method: 'POST', body: formData }),
      updateEvent: (id, data) => {
        const isForm = typeof FormData !== 'undefined' && data instanceof FormData;
        return apiFetch(`/api/events/${id}`, {
          method: 'PATCH',
          body: isForm ? data : JSON.stringify(data)
        });
      },
      cancelEvent: (id) => apiFetch(`/api/events/${id}`, { method: 'DELETE' }),
      interact: (id, type) => {
        const ep = type.toLowerCase() === 'saved' ? 'save' : type.toLowerCase();
        return apiFetch(`/api/events/${id}/${ep}`, { method: 'PUT' });
      },
      removeInteract: (id, type) => {
        const ep = type.toLowerCase() === 'saved' ? 'save' : type.toLowerCase();
        return apiFetch(`/api/events/${id}/${ep}`, { method: 'DELETE' });
      },

      registerEvent: (id) => apiFetch(`/api/events/${id}/register`, { method: 'POST' }),
      cancelRegistration: (id) => apiFetch(`/api/events/${id}/registration`, { method: 'DELETE' }),
      getMyBookings: () => apiFetch('/api/users/me/bookings'),
      getMySaved: () => apiFetch('/api/users/me/saved-events'),
      getTicket: (id) => apiFetch(`/api/tickets/${id}`),
      getStates: () => apiFetch('/api/locations/states'),
      getDistricts: (params = {}) => {
        const qs = new URLSearchParams(params).toString();
        return apiFetch(`/api/locations/districts${qs ? '?' + qs : ''}`);
      },
      getCities: (params = {}) => {
        const qs = new URLSearchParams(params).toString();
        return apiFetch(`/api/locations/cities${qs ? '?' + qs : ''}`);
      },
      lookupPincode: (pin) => apiFetch(`/api/locations/pincode/${pin}`),
      getDiscoveryCities: () => apiFetch('/api/locations/discovery-cities'),
      createPaymentOrder: (registration_id) => apiFetch('/api/payments/create-order', { method: 'POST', body: JSON.stringify({ registration_id }) }),
      verifyPayment: (payload) => apiFetch('/api/payments/verify', { method: 'POST', body: JSON.stringify(payload) }),
      payViaDemoWallet: (payload) => apiFetch('/api/payments/demo-wallet-pay', { method: 'POST', body: JSON.stringify(payload) }),
      getUpiQr: (amount, regId, upiId) => apiFetch(`/api/payments/upi-qr?amount=${encodeURIComponent(amount)}&reg_id=${encodeURIComponent(regId || 0)}${upiId ? '&upi_id=' + encodeURIComponent(upiId) : ''}`),

      getDemands: (city) => apiFetch('/api/demands' + (city && city !== 'all' ? `?city=${encodeURIComponent(city)}` : '')),
      createDemand: (payload) => apiFetch('/api/demands', { method: 'POST', body: JSON.stringify(payload) }),
      supportDemand: (id) => apiFetch(`/api/demands/${id}/support`, { method: 'POST' }),

      requestSecondChance: (id, message) => apiFetch(`/api/events/${id}/second-chance`, { method: 'POST', body: JSON.stringify({ message }) }),

      getMyOrganizedEvents: () => apiFetch('/api/organizer/events'),
      getOrganizerPayments: () => apiFetch('/api/organizer/payments'),
      checkIn: (eventId, qr_token) => apiFetch(`/api/organizer/events/${eventId}/check-in`, { method: 'POST', body: JSON.stringify({ qr_token }) }),
      getAttendance: (eventId) => apiFetch(`/api/organizer/events/${eventId}/attendance`),

      getNotifications: () => apiFetch('/api/notifications'),
      markNotifRead: (id) => apiFetch(`/api/notifications/${id}/read`, { method: 'PATCH' }),
      markAllNotifsRead: () => apiFetch('/api/notifications/read-all', { method: 'PATCH' }),

      getEventReviews: (eventId) => apiFetch(`/api/events/${eventId}/reviews`),
      submitReview: (eventId, rating, comment) => apiFetch(`/api/events/${eventId}/reviews`, { method: 'POST', body: JSON.stringify({ rating, comment }) }),
      getSecondChance: (id) => apiFetch(`/api/events/${id}/second-chance`),
      requestSecondChance: (id, message) => apiFetch(`/api/events/${id}/second-chance`, { method: 'POST', body: JSON.stringify({ message }) }),

      getCategories: () => apiFetch('/api/categories'),
      submitReport: (target_type, target_id, reason, description) => apiFetch('/api/reports', { method: 'POST', body: JSON.stringify({ target_type, target_id, reason, description }) }),

      // Super Admin Authentication & Security
      adminLogin: (payload) => apiFetch('/api/admin/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
      adminVerifyMfa: (payload) => apiFetch('/api/admin/auth/verify-mfa', { method: 'POST', body: JSON.stringify(payload) }),
      adminLogout: () => apiFetch('/api/admin/auth/logout', { method: 'POST' }),
      getAdminProfile: () => apiFetch('/api/admin/auth/me'),
      setupAdminMfa: () => apiFetch('/api/admin/auth/mfa/setup', { method: 'POST' }),
      confirmAdminMfa: (mfa_code) => apiFetch('/api/admin/auth/mfa/confirm', { method: 'POST', body: JSON.stringify({ mfa_code }) }),
      disableAdminMfa: () => apiFetch('/api/admin/auth/mfa/disable', { method: 'POST' }),

      // Super Admin Management & Moderation Modules
      getAdminOverview: (params = '') => apiFetch(`/api/admin/overview${params}`),
      getAdminAttendees: (params = '') => apiFetch(`/api/admin/attendees${params}`),
      getAdminAttendeeDetails: (id) => apiFetch(`/api/admin/attendees/${id}`),
      getAdminUsers: (params = '') => apiFetch(`/api/admin/attendees${params}`),
      updateUserStatus: (userId, account_status, reason = '') => apiFetch(`/api/admin/users/${userId}/status`, { method: 'PATCH', body: JSON.stringify({ account_status, reason }) }),
      getAdminOrganizers: (params = '') => apiFetch(`/api/admin/organizers${params}`),
      getAdminOrganizerDetails: (id) => apiFetch(`/api/admin/organizers/${id}`),
      getAdminOrganizerEarnings: (params = '') => apiFetch(`/api/admin/finance/organizer-earnings${params}`),
      getAdminEvents: (params = '') => apiFetch(`/api/admin/events${params}`),
      getAdminEventDetails: (id) => apiFetch(`/api/admin/events/${id}`),
      moderateEvent: (eventId, moderation_status, reason = '', notify_organizer = true) => apiFetch(`/api/admin/events/${eventId}/moderate`, { method: 'PATCH', body: JSON.stringify({ moderation_status, reason, notify_organizer }) }),
      getAdminAttendance: (params = '') => apiFetch(`/api/admin/attendance${params}`),
      getAdminReviews: (params = '') => apiFetch(`/api/admin/reviews${params}`),
      moderateReview: (reviewId, status, reason = '') => apiFetch(`/api/admin/reviews/${reviewId}/moderate`, { method: 'PATCH', body: JSON.stringify({ status, reason }) }),
      getAdminPayments: (params = '') => apiFetch(`/api/admin/payments${params}`),
      getAdminFinanceReports: (params = '') => apiFetch(`/api/admin/finance/reports${params}`),
      getAdminReports: (params = '') => apiFetch(`/api/admin/reports${params}`),
      updateReport: (reportId, status, resolution_notes = '') => apiFetch(`/api/admin/reports/${reportId}/status`, { method: 'PATCH', body: JSON.stringify({ status, resolution_notes }) }),
      getCategories: () => apiFetch('/api/categories'),
      createCategory: (data) => apiFetch('/api/admin/categories', { method: 'POST', body: JSON.stringify(data) }),
      updateCategory: (id, data) => apiFetch(`/api/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
      getLocationAudit: () => apiFetch('/api/admin/locations/audit'),
      getAdminAlerts: () => apiFetch('/api/admin/notifications/alerts'),
      sendAdminBroadcast: (payload) => apiFetch('/api/admin/broadcast', { method: 'POST', body: JSON.stringify(payload) }),
      getAdminAuditLogs: (params = '') => apiFetch(`/api/admin/audit-logs${params}`),
      getRolesAndPermissions: () => apiFetch('/api/admin/roles-permissions'),
      createAdminUser: (payload) => apiFetch('/api/admin/users/create-admin', { method: 'POST', body: JSON.stringify(payload) }),
      updateAdminRole: (id, admin_role) => apiFetch(`/api/admin/users/${id}/admin-role`, { method: 'PATCH', body: JSON.stringify({ admin_role }) }),
      getPlatformSettings: () => apiFetch('/api/admin/settings'),
      updatePlatformSettings: (payload) => apiFetch('/api/admin/settings', { method: 'PATCH', body: JSON.stringify(payload && payload.settings ? payload : { settings: payload }) }),
      // Admin Add & Remove Data
      deleteAdminUser: (userId) => apiFetch(`/api/admin/users/${userId}`, { method: 'DELETE' }),
      createAdminUserAccount: (payload) => apiFetch('/api/admin/users/create', { method: 'POST', body: JSON.stringify(payload) }),
      deleteAdminEvent: (eventId) => apiFetch(`/api/admin/events/${eventId}`, { method: 'DELETE' }),
      createAdminEvent: (payload) => apiFetch('/api/admin/events/create', { method: 'POST', body: JSON.stringify(payload) }),
      deleteAdminCategory: (catId) => apiFetch(`/api/admin/categories/${catId}`, { method: 'DELETE' }),
      cleanAdminDemoData: () => apiFetch('/api/admin/data/clean-demo', { method: 'POST' }),
      seedAdminDemoData: () => apiFetch('/api/admin/data/seed-demo', { method: 'POST' })
    };

    // ============================================================================
    // FEATURE TOGGLES
    // ============================================================================
    const ENABLE_ADMIN_PORTAL = true; // Admin panel enabled

    // ============================================================================
    // NAVIGATION & VIEW SWITCHER
    // ============================================================================
    const ALL_VIEWS = [
      'home', 'browse', 'details', 'create', 'register', 'login', 'admin-login',
      'bookings', 'saved', 'demands', 'scanner', 'notifications', 'profile', 'admin', 'my-events', 'revenue'
    ];
    let currentView = 'home';
    const navigationHistory = [];

    function handleGlobalBack() {
      if (navigationHistory.length > 0) {
        const prev = navigationHistory.pop();
        navigateTo(prev, false);
      } else if (typeof window !== 'undefined' && window.history && window.history.length > 1) {
        window.history.back();
      } else {
        navigateTo('home', false);
      }
    }
    if (typeof window !== 'undefined') {
      window.handleGlobalBack = handleGlobalBack;
    }

    function navigateTo(viewName, pushHistory = true) {
      if (!viewName) viewName = 'home';
      // Feature toggle: Admin panel temporarily disabled for general users
      if ((viewName === 'admin' || viewName === 'admin-login') && !ENABLE_ADMIN_PORTAL && (!currentUser || currentUser.role !== 'Admin')) {
        showToast('🛡️ Admin Panel is currently disabled.');
        if (currentView !== 'home') navigateTo('home', false);
        return;
      }

      // Role protection: Admin is strictly for Admin users
      if (viewName === 'admin' && (!currentUser || currentUser.role !== 'Admin')) {
        showToast('🔒 System Administrator credentials required. Opening Admin Login...');
        navigateTo('admin-login', pushHistory);
        return;
      }

      // Role protection: Scanner, Create Event, and Revenue Hub are strictly for Organizers
      // Demand Engine is open to both Attendees and Organizers!
      if ((viewName === 'scanner' || viewName === 'create' || viewName === 'revenue' || viewName === 'my-events') && (!currentUser || currentUser.role !== 'Organizer')) {
        showToast('⚠️ Organizer login required to access this feature.');
        navigateTo('login', pushHistory);
        return;
      }

      // User account protection: Profile, Bookings, Saved, Notifications are strictly for logged-in users
      if ((viewName === 'profile' || viewName === 'bookings' || viewName === 'saved' || viewName === 'notifications') && !currentUser) {
        showToast('Please log in to access this page.');
        navigateTo('login', pushHistory);
        return;
      }

      // Record browser history & state stack (HTML5 History API)
      if (pushHistory && currentView !== viewName) {
        navigationHistory.push(currentView);
        try {
          if (typeof window !== 'undefined' && window.history && window.history.pushState) {
            const newHash = (viewName === 'home') ? '' : '#' + viewName;
            const newUrl = window.location.pathname + window.location.search + newHash;
            window.history.pushState({ view: viewName }, '', newUrl);
          }
        } catch (_) {}
      }

      currentView = viewName;

      // Update in-app return/back button visibility
      const navBackBtn = (typeof document !== 'undefined') ? document.getElementById('navGlobalBackBtn') : null;
      if (navBackBtn) {
        navBackBtn.style.display = (viewName === 'home') ? 'none' : 'inline-flex';
      }

      // 1. Hide ALL view sections unconditionally
      document.querySelectorAll('section[id^="view-"]').forEach(el => {
        el.classList.add('hidden');
      });
      ALL_VIEWS.forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.add('hidden');
      });

      // 2. Remove active highlight from ALL preview and navigation pills
      document.querySelectorAll('.demo-pill').forEach(pill => {
        pill.classList.remove('active');
      });

      // 3. Show ONLY the selected view and activate its pill
      const targetEl = document.getElementById(`view-${viewName}`);
      if (targetEl) targetEl.classList.remove('hidden');

      const activePill = document.getElementById(`pill-${viewName}`);
      if (activePill) activePill.classList.add('active');

      const topNavbar = document.getElementById('topNavbar');
      if (viewName === 'login' || viewName === 'register' || viewName === 'admin-login') {
        topNavbar.classList.add('hidden');
      } else {
        topNavbar.classList.remove('hidden');
      }

      const navCenterTagline = document.getElementById('navCenterTagline');
      if (navCenterTagline) {
        if (currentUser) {
          navCenterTagline.style.display = 'none';
        } else {
          navCenterTagline.style.display = (viewName === 'home') ? 'none' : 'block';
        }
      }

      updateNavbarUserUI();
      window.scrollTo(0, 0);

      // Clean form state when entering login/register
      if (viewName === 'login') resetLoginForm();
      if (viewName === 'register') resetRegisterForm();

      // Trigger view-specific loaders
      if (viewName === 'admin-login') resetAdminLoginForm();
      if (viewName === 'home') loadHomeEvents();
      if (viewName === 'browse') renderBrowseCards();
      if (viewName === 'bookings') loadBookings();
      if (viewName === 'saved') loadSavedEvents();
      if (viewName === 'demands') loadDemands();
      if (viewName === 'scanner') loadScannerEvents();
      if (viewName === 'notifications') loadNotifications();
      if (viewName === 'profile') loadProfile();
      if (viewName === 'admin') loadAdminDashboard();
      if (viewName === 'revenue') loadOrganizerRevenuePage();
      if (viewName === 'my-events') loadMyOrganizedEventsPage();
      if (viewName === 'create') {
        setTimeout(() => {
          initCreateEventMap();
          if (ceMap) ceMap.invalidateSize();
        }, 150);
      }
      if (viewName === 'details') {
        if (!window.currentDetailedEventId && (!activeEventsList || activeEventsList.length === 0)) {
          refreshEventDetailsForCurrentCity();
        }
        setTimeout(() => {
          if (detailMap) detailMap.invalidateSize();
        }, 150);
      }
    }

    function switchToOrganizerCreate() {
      if (!currentUser) {
        showToast('⚠️ Please log in with an Organizer account to create an event.');
        navigateTo('login');
        return;
      }
      if (currentUser.role !== 'Organizer') {
        showToast('⚠️ Organizer account required to create and host events.');
        navigateTo('login');
        return;
      }
      navigateTo('create');
    }

    function updateNavbarUserUI() {
      const guestBox = document.getElementById('navGuestActions');
      const userBox = document.getElementById('navUserActions');

      const demandLink = document.getElementById('navDemandLink');
      const createLink = document.getElementById('navCreateLink');
      const myEventsLink = document.getElementById('navMyEventsLink');
      const pillMyEvents = document.getElementById('pill-my-events');
      const scannerLink = document.getElementById('navScannerLink');
      const revenueLink = document.getElementById('navRevenueLink');
      const adminLink = document.getElementById('navAdminLink');

      const pillDemands = document.getElementById('pill-demands');
      const pillScanner = document.getElementById('pill-scanner');
      const pillRevenue = document.getElementById('pill-revenue');
      const pillCreate = document.getElementById('pill-create');
      const pillAdmin = document.getElementById('pill-admin');

      const isOrg = Boolean(currentUser && currentUser.role === 'Organizer');
      const isAdmin = Boolean(currentUser && currentUser.role === 'Admin');

      if (currentUser) {
        guestBox.classList.add('hidden');
        userBox.classList.remove('hidden');

        document.getElementById('navUserName').textContent = currentUser.name || 'User';
        document.getElementById('navUserRole').textContent = `(${currentUser.role || 'Attendee'})`;
      } else {
        guestBox.classList.remove('hidden');
        userBox.classList.add('hidden');
      }

      const navCenterTagline = document.getElementById('navCenterTagline');
      if (navCenterTagline) {
        if (currentUser || currentView === 'home' || currentView === 'login' || currentView === 'register' || currentView === 'admin-login') {
          navCenterTagline.style.display = 'none';
        } else {
          navCenterTagline.style.display = 'block';
        }
      }

      updateWalletDisplays();
      // Demand Engine is accessible to all logged-in users (both Attendees & Organizers)
      if (demandLink) demandLink.style.display = currentUser ? 'inline-block' : 'none';
      if (createLink) createLink.style.display = isOrg ? 'inline-block' : 'none';
      if (myEventsLink) myEventsLink.style.display = isOrg ? 'inline-block' : 'none';
      const orgBrowseStats = document.getElementById('organizerBrowseStats');
      if (orgBrowseStats) orgBrowseStats.style.display = isOrg ? 'block' : 'none';
      if (pillMyEvents) pillMyEvents.style.display = isOrg ? 'inline-block' : 'none';
      if (scannerLink) scannerLink.style.display = isOrg ? 'inline-block' : 'none';
      if (revenueLink) revenueLink.style.display = isOrg ? 'inline-block' : 'none';
      if (adminLink) adminLink.style.display = (ENABLE_ADMIN_PORTAL && isAdmin) ? 'inline-block' : 'none';

      if (pillDemands) pillDemands.style.display = 'inline-block';
      if (pillScanner) pillScanner.style.display = isOrg ? 'inline-block' : 'none';
      if (pillRevenue) pillRevenue.style.display = isOrg ? 'inline-block' : 'none';
      if (pillCreate) pillCreate.style.display = isOrg ? 'inline-block' : 'none';
      if (pillAdmin) pillAdmin.style.display = ENABLE_ADMIN_PORTAL ? 'inline-block' : 'none';

      // Move Register & Log In out of sight when user is authenticated
      const guestPills = document.querySelectorAll('.demo-pill.guest-only');
      guestPills.forEach(p => {
        p.style.display = currentUser ? 'none' : 'inline-block';
      });
    }

    // ============================================================================
    // DEMO SHORTCUT BAR TOGGLE / MINIMIZE
    // ============================================================================
    function toggleDemoBarVisibility() {
      const bar = document.getElementById('quickScreenBar');
      const badge = document.getElementById('demoBarCollapsedBadge');
      if (!bar) return;
      const isCurrentlyHidden = bar.classList.contains('hidden');
      if (isCurrentlyHidden) {
        bar.classList.remove('hidden');
        if (badge) badge.classList.add('hidden');
        try { localStorage.setItem('meetior_demo_bar_collapsed', 'false'); } catch (_) {}
      } else {
        bar.classList.add('hidden');
        if (badge) badge.classList.remove('hidden');
        try { localStorage.setItem('meetior_demo_bar_collapsed', 'true'); } catch (_) {}
      }
    }

    function initDemoBarState() {
      try {
        const isCollapsed = localStorage.getItem('meetior_demo_bar_collapsed') !== 'false';
        const bar = document.getElementById('quickScreenBar');
        const badge = document.getElementById('demoBarCollapsedBadge');
        if (isCollapsed && bar && badge) {
          bar.classList.add('hidden');
          badge.classList.remove('hidden');
        }
      } catch (_) {}
    }

    // ============================================================================
    
    // ============================================================================
    // BOOKMYSHOW-STYLE BROWSING CITY SELECTOR & ALL-INDIA DISCOVERY
    // ============================================================================
    const CANONICAL_CITY_MAP = {
      'ahemdabad': 'Ahmedabad',
      'ahmadabad': 'Ahmedabad',
      'amdavad': 'Ahmedabad',
      'ahmedabad': 'Ahmedabad',
      'karnavati': 'Ahmedabad',
      'baroda': 'Vadodara',
      'vadodara': 'Vadodara',
      'surat': 'Surat',
      'gandhinagar': 'Gandhinagar',
      'rajkot': 'Rajkot',
      'bombay': 'Mumbai',
      'mumbai': 'Mumbai',
      'navi mumbai': 'Navi Mumbai',
      'poona': 'Pune',
      'pune': 'Pune',
      'bangalore': 'Bengaluru',
      'bengaluru': 'Bengaluru',
      'calcutta': 'Kolkata',
      'kolkata': 'Kolkata',
      'madras': 'Chennai',
      'chennai': 'Chennai',
      'delhi': 'Delhi',
      'new delhi': 'Delhi',
      'gurgaon': 'Gurugram',
      'gurugram': 'Gurugram',
      'noida': 'Noida',
      'allahabad': 'Prayagraj',
      'prayagraj': 'Prayagraj',
      'banaras': 'Varanasi',
      'benares': 'Varanasi',
      'kashi': 'Varanasi',
      'varanasi': 'Varanasi',
      'cochin': 'Kochi',
      'kochi': 'Kochi',
      'trivandrum': 'Thiruvananthapuram',
      'thiruvananthapuram': 'Thiruvananthapuram',
      'pondicherry': 'Puducherry',
      'puducherry': 'Puducherry',
      'panjim': 'Panaji',
      'panaji': 'Panaji',
      'mangalore': 'Mangaluru',
      'mangaluru': 'Mangaluru',
      'mysore': 'Mysuru',
      'mysuru': 'Mysuru',
      'belgaum': 'Belagavi',
      'belagavi': 'Belagavi',
      'gulbarga': 'Kalaburagi',
      'kalaburagi': 'Kalaburagi',
      'simla': 'Shimla',
      'shimla': 'Shimla',
      'vizag': 'Visakhapatnam',
      'visakhapatnam': 'Visakhapatnam',
      'gauhati': 'Guwahati',
      'guwahati': 'Guwahati'
    };

    function resolveCanonicalCity(city) {
      if (!city || typeof city !== 'string') return '';
      const trimmed = city.trim();
      const lower = trimmed.toLowerCase();
      return CANONICAL_CITY_MAP[lower] || trimmed;
    }

    let activeBrowsingCity = resolveCanonicalCity(localStorage.getItem('meetior_browsing_city')) || 'Ahmedabad';
    let cachedDiscoveryCities = [];

    function updateBrowsingCityUI(city) {
      activeBrowsingCity = resolveCanonicalCity(city) || 'Ahmedabad';
      localStorage.setItem('meetior_browsing_city', activeBrowsingCity);

      const navLabel = document.getElementById('navCurrentCityLabel');
      if (navLabel) navLabel.textContent = (activeBrowsingCity === 'all') ? 'All India' : activeBrowsingCity;

      const homePill = document.getElementById('homeSearchCityPill');
      if (homePill) homePill.textContent = (activeBrowsingCity === 'all') ? 'All India 🇮🇳' : activeBrowsingCity;

      const homeSelect = document.getElementById('homeCitySelect');
      if (homeSelect) {
        if (![...homeSelect.options].some(o => o.value === activeBrowsingCity)) {
          const opt = document.createElement('option');
          opt.value = activeBrowsingCity;
          opt.textContent = activeBrowsingCity;
          homeSelect.appendChild(opt);
        }
        homeSelect.value = activeBrowsingCity;
      }

      updateCityHeadings();
    }

    async function applyGlobalCityChange(city, syncBackend = false) {
      if (!city) return;
      const cleanCity = resolveCanonicalCity(city.trim());
      if (!cleanCity) return;

      // 1. Update UI city browsing state and local storage
      updateBrowsingCityUI(cleanCity);

      // 2. Synchronize profile input and labels
      const profileCityEl = document.getElementById('profileEditCity');
      if (profileCityEl) profileCityEl.value = cleanCity;

      const profileCityVal = document.getElementById('profileCityVal');
      if (profileCityVal) profileCityVal.textContent = cleanCity;

      const profileDistrictVal = document.getElementById('profileDistrictVal');
      if (profileDistrictVal) profileDistrictVal.textContent = cleanCity;

      // 3. Update current user object if logged in
      if (currentUser) {
        currentUser.city = cleanCity;
        if (syncBackend) {
          try {
            await API.updateProfile({ name: currentUser.name, city: cleanCity });
          } catch (_) {}
        }
      }

      // 4. Reload active feeds and demand engine
      loadHomeEvents();
      renderBrowseCards();
      if (typeof currentView !== 'undefined' && currentView === 'demands') {
        loadDemands();
      }
      if (typeof currentView !== 'undefined' && currentView === 'details') {
        refreshEventDetailsForCurrentCity();
      }
    }

    async function openCityPickerModal() {
      const modal = document.getElementById('cityPickerModal');
      if (!modal) return;
      modal.classList.remove('hidden');

      if (cachedDiscoveryCities.length === 0) {
        try {
          const res = await API.getDiscoveryCities();
          if (res && res.cities) cachedDiscoveryCities = res.cities;
        } catch (_) {
          cachedDiscoveryCities = ['Ahmedabad', 'Gandhinagar', 'Surat', 'Vadodara', 'Rajkot', 'Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'Hyderabad', 'Jaipur', 'Lucknow'];
        }
      }
      renderCityPickerModalList(cachedDiscoveryCities);
    }

    function closeCityPickerModal() {
      const modal = document.getElementById('cityPickerModal');
      if (modal) modal.classList.add('hidden');
    }

    function selectBrowsingCity(city) {
      const canonical = resolveCanonicalCity(city);
      updateBrowsingCityUI(canonical);
      closeCityPickerModal();
      showToast(`Browsing events in: ${canonical === 'all' ? 'All India 🇮🇳' : canonical}`);
      loadHomeEvents();
      renderBrowseCards();
      if (typeof currentView !== 'undefined' && currentView === 'details') {
        refreshEventDetailsForCurrentCity();
      }
    }

    function renderCityPickerModalList(cities) {
      const popContainer = document.getElementById('popularCitiesList');
      const allContainer = document.getElementById('allCitiesGrid');
      if (!popContainer || !allContainer) return;

      const popular = ['all', 'Ahmedabad', 'Gandhinagar', 'Surat', 'Mumbai', 'Pune', 'Bengaluru', 'Delhi', 'Hyderabad'];

      popContainer.innerHTML = popular.map(c => {
        const label = (c === 'all') ? 'All India 🇮🇳' : escapeHtml(c);
        const isActive = (activeBrowsingCity === c) ? 'active' : '';
        return `<button type="button" class="city-chip-pill ${isActive}" onclick="selectBrowsingCity('${escapeHtml(c)}')">${label}</button>`;
      }).join('');

      allContainer.innerHTML = cities.map(c => {
        const isActive = (activeBrowsingCity && activeBrowsingCity.toLowerCase() === c.toLowerCase()) ? 'active' : '';
        const safeJsCity = escapeHtml(JSON.stringify(c));
        return `<div class="city-grid-item ${isActive}" onclick="selectBrowsingCity(${safeJsCity})">${escapeHtml(c)}</div>`;
      }).join('');
    }

    function filterCityModalList(query) {
      const raw = (query || '').trim();
      const q = raw.toLowerCase();
      const allContainer = document.getElementById('allCitiesGrid');
      if (!allContainer) return;

      const filtered = cachedDiscoveryCities.filter(c => c.toLowerCase().includes(q));

      let customOptionHtml = '';
      if (raw.length >= 2) {
        const titleCased = raw.charAt(0).toUpperCase() + raw.slice(1);
        const safeJsCustom = escapeHtml(JSON.stringify(titleCased));
        customOptionHtml = `
          <button type="button" class="city-chip-pill active select-custom-city-btn" onclick="selectBrowsingCity(${safeJsCustom})" style="grid-column: 1 / -1; margin-bottom: 8px; text-align: left; padding: 10px 16px; border-radius: 999px; cursor: pointer;">
            📍 Select "${escapeHtml(titleCased)}" as your city →
          </button>
        `;
      }

      const itemsHtml = filtered.map(c => {
        const isActive = (activeBrowsingCity && activeBrowsingCity.toLowerCase() === c.toLowerCase()) ? 'active' : '';
        const safeJsCity = escapeHtml(JSON.stringify(c));
        return `<div class="city-grid-item ${isActive}" onclick="selectBrowsingCity(${safeJsCity})">${escapeHtml(c)}</div>`;
      }).join('');

      allContainer.innerHTML = customOptionHtml + (itemsHtml || (raw ? '<div class="city-modal-helper" style="grid-column: 1 / -1; padding: 10px; font-size: 0.95rem;">Click the button above to browse in ' + escapeHtml(raw) + '!</div>' : ''));
    }

    // ============================================================================
    // HOME & BROWSE EVENTS (EVERY CITY + SPECIFIC CITIES)
    // ============================================================================
    let activeEventsList = [...EVENTS_DATA];
    async function exploreCategoryFromHome(catSlug) {
      const catSelect = document.getElementById('browseCategoryFilter');
      if (catSelect) {
        catSelect.value = catSlug;
      }
      navigateTo('browse');
    }

    async function loadHomeEvents() {
      const city = resolveCanonicalCity(activeBrowsingCity) || 'Ahmedabad';
      const params = { limit: 12, ...(city === 'all' ? {} : { city }) };
      activeEventsList = [];
      renderHomeCardsWithData([]);
      try {
        const res = await API.getEvents(params);
        if (city !== activeBrowsingCity && resolveCanonicalCity(city) !== resolveCanonicalCity(activeBrowsingCity)) return;
        activeEventsList = Array.isArray(res.events) ? res.events : [];
        renderHomeCardsWithData(activeEventsList);
        updateCityHeadings();
      } catch (err) {
        if (city !== activeBrowsingCity && resolveCanonicalCity(city) !== resolveCanonicalCity(activeBrowsingCity)) return;
        const container = document.getElementById('homeCardsContainer');
        if (container) container.textContent = 'Events could not be loaded. Please try again.';
      }
    }

    function renderHomeCardsWithData(events) {
      const spotlightEl = document.getElementById('homeSpotlightContainer');
      const container = document.getElementById('homeCardsContainer');
      if (!spotlightEl || !container) return;

      if (!events || events.length === 0) {
        spotlightEl.innerHTML = '';
        container.innerHTML = '<div class="sketch-box" style="grid-column: 1 / -1; padding: 28px; text-align: center; font-family: var(--font-hand); font-size: 1.2rem;">No events in this city yet. Try another city or create an event!</div>';
        return;
      }

      // 1. Featured Spotlight Event (First event as wide hero banner)
      const feat = events[0];
      const featImg = feat.image_url || feat.original_image_url || getEventFallbackImageUrl(feat);
      const featLoc = feat.location ? (feat.location.venue_name || feat.location.city) : (feat.city || 'Event Venue');
      const featDate = feat.start_datetime
        ? new Date(feat.start_datetime).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
        : (feat.homeDate || 'Featured Gathering');
      const featNumPrice = parseFloat(feat.price);
      const featIsFree = isNaN(featNumPrice) || featNumPrice <= 0 || feat.isFree === true || feat.is_free === true || feat.price === 0 || feat.price === '0';
      const featPriceLabel = featIsFree ? 'FREE' : `₹${featNumPrice % 1 === 0 ? featNumPrice.toFixed(0) : featNumPrice.toFixed(2)}`;
      const featBadgeClass = featIsFree ? 'free' : 'paid';
      const featBadgeIcon = featIsFree ? '🎁' : '🎟️';

      spotlightEl.innerHTML = `
        <div class="sketch-box spotlight-event-card" onclick="openEventDetailsByIndex(0)" style="cursor:pointer; padding: 18px 22px; display: flex; gap: 24px; align-items: center; flex-wrap: wrap; background: #fffdf5; border: 2.5px solid #222; border-radius: 20px; box-shadow: 4px 4px 0 #222;">
          <div style="flex: 1.1; min-width: 280px; position: relative; height: 210px; border-radius: 16px; overflow: hidden; border: 2px solid #333;">
            <img src="${escapeHtml(API_BASE + featImg)}" alt="${escapeHtml(feat.title)}" style="width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;" onerror="this.onerror=null; this.src='${escapeHtml(API_BASE + getEventFallbackImageUrl(feat))}';"/>
            <span class="price-pill ${featBadgeClass}" style="position: absolute; bottom: 10px; right: 10px;">${featBadgeIcon} ${escapeHtml(featPriceLabel)}</span>
            <span style="position: absolute; top: 10px; left: 10px; background: #ff4757; color: #fff; font-family: 'Fredoka', cursive; font-size: 0.82rem; padding: 4px 10px; border-radius: 999px; border: 1.5px solid #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.3); font-weight: 700;">
              ⭐ SPOTLIGHT EVENT OF THE WEEK
            </span>
          </div>
          <div style="flex: 1.2; min-width: 280px;">
            <div class="spotlight-category-pill">
              ${escapeHtml(feat.category?.name || feat.category || 'Featured')}
            </div>
            <h3 style="font-family: 'Fredoka', cursive; font-size: 1.55rem; color: #22252a; margin: 0 0 8px; line-height: 1.25;">
              ${escapeHtml(feat.title)}
            </h3>
            <div style="font-family: 'Patrick Hand', cursive; font-size: 1.1rem; color: #444; margin-bottom: 4px;">
              📅 ${escapeHtml(featDate)}
            </div>
            <div style="font-family: 'Patrick Hand', cursive; font-size: 1.05rem; color: #555; margin-bottom: 12px;">
              📍 ${escapeHtml(featLoc)}
            </div>
            <p style="font-family: 'Patrick Hand', cursive; font-size: 1.02rem; color: #666; margin: 0 0 16px; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
              ${escapeHtml(feat.description || 'Join this exciting community gathering in your city!')}
            </p>
            <button class="btn-crayon-yellow" style="padding: 9px 24px; font-size: 1.08rem; border-radius: 999px;" onclick="event.stopPropagation(); openEventDetailsByIndex(0);">
              View Details & Book Pass →
            </button>
          </div>
        </div>
      `;

      // 2. Weekend Highlights: Events 1..3 only! (Max 3 cards, not all!)
      const weekendEvents = events.slice(1, 4);
      if (weekendEvents.length === 0) {
        container.innerHTML = '';
        return;
      }

      container.innerHTML = weekendEvents.map((ev, idx) => {
        const globalIdx = idx + 1; // points to activeEventsList index
        const imgPath = ev.image_url || ev.original_image_url || getEventFallbackImageUrl(ev);
        const art = imgPath
          ? `<img src="${escapeHtml(API_BASE + imgPath)}" alt="${escapeHtml(ev.title)}" style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;" onerror="this.onerror=null; this.src='${escapeHtml(API_BASE + getEventFallbackImageUrl(ev))}';"/>`
          : getEventIllustration(ev);
        const loc = ev.location ? (ev.location.venue_name || ev.location.city) : (ev.city || 'Event Venue');
        const dateStr = ev.start_datetime
          ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { weekday: 'short', hour: '2-digit', minute:'2-digit' })
          : (ev.homeDate || 'This Weekend');

        const numPrice = parseFloat(ev.price);
        const isFree = isNaN(numPrice) || numPrice <= 0 || ev.isFree === true || ev.is_free === true || ev.price === 0 || ev.price === '0' || ev.price === '0.00';
        const priceLabel = isFree ? 'FREE' : `₹${numPrice % 1 === 0 ? numPrice.toFixed(0) : numPrice.toFixed(2)}`;
        const badgeClass = isFree ? 'free' : 'paid';
        const badgeIcon = isFree ? '🎁' : '🎟️';

        return `
          <article class="sketch-box event-card" onclick="openEventDetailsByIndex(${globalIdx})" style="cursor:pointer;">
            <div class="card-illustration">
              ${art}
              <span class="price-pill ${badgeClass}">${badgeIcon} ${escapeHtml(priceLabel)}</span>
            </div>
            <h4>${escapeHtml(ev.title)}</h4>
            <div class="card-meta">📅 ${escapeHtml(dateStr)}</div>
            <div class="card-meta">📍 ${escapeHtml(loc)}</div>
            <div class="card-btn-wrap">
              <button class="btn-crayon-yellow btn-card-view" onclick="event.stopPropagation(); openEventDetailsByIndex(${globalIdx})">
                View Details →
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    let currentBrowsePage = 1;
    const BROWSE_PAGE_SIZE = 6;

    let browseNearbySuggestionBanner = '';

    function renderBrowseCardsList(events) {
      const container = document.getElementById('browseCardsContainer');
      if (!container) return;

      // Update Organizer Market Landscape Summary
      const catSummaryEl = document.getElementById('organizerCategoryStatsSummary');
      if (catSummaryEl) {
        if (!events || events.length === 0) {
          catSummaryEl.textContent = 'No active gatherings in this category/filter yet. Great opportunity to create one!';
        } else {
          const counts = {};
          events.forEach(e => {
            const cName = e.category?.name || e.category || 'General';
            counts[cName] = (counts[cName] || 0) + 1;
          });
          catSummaryEl.innerHTML = Object.entries(counts).map(([name, count]) => `<strong>${escapeHtml(name)}</strong> (${count})`).join(' · ');
        }
      }

      const cityName = (activeBrowsingCity === 'all') ? 'India' : (activeBrowsingCity || 'Ahmedabad');

      if (!events || events.length === 0) {
        const dateFilter = document.getElementById('browseDateFilter')?.value || 'all';
        let dateMsg = '';
        if (dateFilter && dateFilter !== 'all') {
          const opt = document.getElementById('browseDateFilter')?.selectedOptions?.[0];
          dateMsg = ` for ${opt ? opt.text : dateFilter}`;
        }
        container.innerHTML = `
          <div class="sketch-box" style="grid-column: 1 / -1; padding: 36px 20px; text-align: center; background: #fffdf5; border: 2.5px dashed #B71540; border-radius: 18px; margin: 12px 0;">
            <div style="font-size: 2.5rem; margin-bottom: 8px;">🗓️✨</div>
            <h3 style="font-family: 'Fredoka', cursive; font-size: 1.5rem; color: #22252A; margin-bottom: 8px;">
              No public gatherings scheduled in ${escapeHtml(cityName)}${escapeHtml(dateMsg)}!
            </h3>
            <p style="font-family: 'Patrick Hand', cursive; font-size: 1.2rem; color: #666; max-width: 540px; margin: 0 auto 18px;">
              Be the spark in your local community! You can request a gathering on the Demand Engine or switch the date filter to view events on all dates.
            </p>
            <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
              <button class="btn-crayon-yellow" onclick="document.getElementById('browseDateFilter').value='all'; renderBrowseCards();" style="padding: 10px 20px; font-size: 1.05rem; cursor: pointer;">
                🔄 Show All Upcoming Dates
              </button>
              <button class="btn-crayon-green" onclick="navigateTo('demands')" style="padding: 10px 20px; font-size: 1.05rem; cursor: pointer;">
                💡 Request on Demand Engine
              </button>
            </div>
          </div>`;
        renderBrowsePagination(0, 1, 0);
        return;
      }

      const totalPages = Math.ceil(events.length / BROWSE_PAGE_SIZE);
      if (currentBrowsePage > totalPages) currentBrowsePage = totalPages || 1;
      if (currentBrowsePage < 1) currentBrowsePage = 1;

      const startIndex = (currentBrowsePage - 1) * BROWSE_PAGE_SIZE;
      const pageEvents = events.slice(startIndex, startIndex + BROWSE_PAGE_SIZE);

      let cardsHtml = pageEvents.map((ev, pageIdx) => {
        const globalIdx = startIndex + pageIdx;
        const numPrice = parseFloat(ev.price);
        const isFree = isNaN(numPrice) || numPrice <= 0 || ev.isFree === true || ev.is_free === true || ev.price === 0 || ev.price === '0' || ev.price === '0.00';
        const priceLabel = isFree ? 'FREE' : `₹${numPrice % 1 === 0 ? numPrice.toFixed(0) : numPrice.toFixed(2)}`;
        const badgeClass = isFree ? 'free' : 'paid';
        const badgeIcon = isFree ? '🎁' : '🎟️';
        const imgPath = ev.image_url || ev.original_image_url || getEventFallbackImageUrl(ev);
        const art = imgPath
          ? `<img src="${escapeHtml(API_BASE + imgPath)}" alt="${escapeHtml(ev.title)}" style="width:100%; height:100%; object-fit:cover; object-position:center; display:block;" onerror="this.onerror=null; this.src='${escapeHtml(API_BASE + getEventFallbackImageUrl(ev))}';"/>`
          : getEventIllustration(ev);
        const loc = ev.location ? (ev.location.venue_name || ev.location.city) : (ev.city || 'Event Venue');
        const dateStr = ev.start_datetime
          ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { weekday: 'short', month:'short', day:'numeric', hour: '2-digit', minute:'2-digit' })
          : (ev.browseDate || 'Upcoming');

        return `
          <article class="sketch-box event-card" onclick="openEventDetailsByIndex(${globalIdx})" style="cursor:pointer;">
            <div class="card-illustration">
              ${art}
              <span class="price-pill ${badgeClass}">${badgeIcon} ${escapeHtml(priceLabel)}</span>
            </div>
            <h4>${escapeHtml(ev.title)}</h4>
            <div class="card-meta">📅 ${escapeHtml(dateStr)}</div>
            <div class="card-meta">📍 ${escapeHtml(loc)}</div>
            <div class="card-btn-wrap">
              <button class="btn-crayon-yellow btn-card-view" onclick="event.stopPropagation(); openEventDetailsByIndex(${globalIdx})">
                View Details →
              </button>
            </div>
          </article>
        `;
      }).join('');

      // If user has reached the final page of events, append the warm friendly prompt
      if (currentBrowsePage === totalPages) {
        cardsHtml += `
          <div class="sketch-box end-of-events-box" style="grid-column: 1 / -1; padding: 22px 20px; text-align: center; margin-top: 14px; background: #fffcf0; border: 2px dashed #e67e22; border-radius: 16px;">
            <div style="font-size: 1.8rem; margin-bottom: 6px;">🎉🎈</div>
            <h3 style="font-family: 'Fredoka', cursive; font-size: 1.35rem; color: #22252a; margin-bottom: 4px;">
              You've caught up with all events in ${escapeHtml(cityName)}!
            </h3>
            <p style="font-family: 'Patrick Hand', cursive; font-size: 1.15rem; color: #555; margin-bottom: 14px; max-width: 520px; margin-left: auto; margin-right: auto;">
              Looking for a Book Fair, Heritage Photowalk, or Music Jam that isn't listed yet? Rally fellow locals or create it yourself!
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button class="btn-crayon-yellow" onclick="navigateTo('demands')" style="padding: 8px 18px; font-size: 1rem; cursor: pointer;">
                💡 Request on Demand Engine
              </button>
              <button class="btn-crayon-green" onclick="navigateTo('create')" style="padding: 8px 18px; font-size: 1rem; cursor: pointer;">
                🎨 Host a Gathering Yourself
              </button>
            </div>
          </div>
        `;
      }

      container.innerHTML = (browseNearbySuggestionBanner || '') + cardsHtml;
      renderBrowsePagination(events.length, currentBrowsePage, totalPages);
    }

    function renderBrowsePagination(totalItems, currentPage, totalPages) {
      const bar = document.getElementById('browsePaginationBar') || document.querySelector('.pagination-bar');
      if (!bar) return;

      if (totalItems === 0) {
        bar.innerHTML = '';
        bar.style.display = 'none';
        return;
      }

      bar.style.display = 'flex';
      if (totalPages <= 1) {
        bar.innerHTML = `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #555;">✨ Showing all ${totalItems} gathering${totalItems === 1 ? '' : 's'}</span>`;
        return;
      }

      let html = `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #444; margin-right: 4px;">Page:</span>`;

      const prevDisabled = currentPage === 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num" ${prevDisabled} onclick="selectPage(this, ${currentPage - 1})">◀ Prev</button>`;

      for (let p = 1; p <= totalPages; p++) {
        const isActive = (p === currentPage) ? 'active' : '';
        html += `<button class="page-num ${isActive}" onclick="selectPage(this, ${p})">${p}</button>`;
      }

      const nextDisabled = currentPage === totalPages ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num" ${nextDisabled} onclick="selectPage(this, ${currentPage + 1})">Next ▶</button>`;

      bar.innerHTML = html;
    }

    function selectPage(btn, pageNum) {
      if (!activeEventsList || activeEventsList.length === 0) return;
      const totalPages = Math.ceil(activeEventsList.length / BROWSE_PAGE_SIZE);
      if (pageNum < 1 || pageNum > totalPages) return;
      currentBrowsePage = pageNum;
      renderBrowseCardsList(activeEventsList);
      const container = document.getElementById('browseCardsContainer');
      if (container) {
        window.scrollTo(0, Math.max(0, container.offsetTop - 100));
      }
    }

    function matchesDateFilter(ev, filterValue) {
      if (!filterValue || filterValue === 'all') return true;

      const dateRaw = ev.start_datetime;
      if (!dateRaw) {
        const textDate = (ev.browseDate || ev.homeDate || ev.date || '').toLowerCase();
        if (filterValue.length === 3) {
          return textDate.includes(filterValue.toLowerCase());
        }
        return true;
      }

      const evDate = new Date(dateRaw);
      if (isNaN(evDate.getTime())) return true;

      const now = new Date();
      const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
      const dayAfterTomorrowStart = new Date(tomorrowStart.getTime() + 24 * 60 * 60 * 1000);
      const sevenDaysLater = new Date(todayStart.getTime() + 7 * 24 * 60 * 60 * 1000);

      if (filterValue === 'today') {
        return evDate >= todayStart && evDate < tomorrowStart;
      }
      if (filterValue === 'tomorrow') {
        return evDate >= tomorrowStart && evDate < dayAfterTomorrowStart;
      }
      if (filterValue === 'weekend') {
        const day = evDate.getDay(); // 0 is Sun, 5 is Fri, 6 is Sat
        return day === 5 || day === 6 || day === 0;
      }
      if (filterValue === 'this_week') {
        return evDate >= todayStart && evDate < sevenDaysLater;
      }

      const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
      const evDayName = dayNames[evDate.getDay()];
      return evDayName === filterValue.toLowerCase();
    }

    async function renderBrowseCards(keepPage = false) {
      if (!keepPage) currentBrowsePage = 1;
      browseNearbySuggestionBanner = '';
      const query = (document.getElementById('browseSearchInput')?.value || '').trim();
      const cat = document.getElementById('browseCategoryFilter')?.value || 'all';
      const dateFilter = document.getElementById('browseDateFilter')?.value || 'all';
      const city = resolveCanonicalCity(activeBrowsingCity) || 'Ahmedabad';
      activeEventsList = [];
      renderBrowseCardsList([]);
      const params = { limit: 50 };
      if (query) params.search = query;
      if (cat !== 'all') params.category = cat;
      if (city !== 'all') params.city = city;
      try {
        const res = await API.getEvents(params);
        if (city !== activeBrowsingCity && resolveCanonicalCity(city) !== resolveCanonicalCity(activeBrowsingCity)) return;
        activeEventsList = Array.isArray(res.events) ? res.events : [];
        renderBrowseCardsList(activeEventsList.filter(ev => matchesDateFilter(ev, dateFilter)));
      } catch (err) {
        if (city !== activeBrowsingCity && resolveCanonicalCity(city) !== resolveCanonicalCity(activeBrowsingCity)) return;
        showToast('Events could not be loaded. Please try again.');
      }
    }

    function updateCityHeadings() {
      const city = activeBrowsingCity || 'Ahmedabad';
      const isAll = (city === 'all');
      const label = isAll ? 'India' : city;

      document.querySelectorAll('.organizerCurrentCityName').forEach(el => {
        el.textContent = label;
      });

      const titleEl = document.getElementById('homeWeekendTitle');
      if (titleEl) {
        titleEl.textContent = isAll
          ? 'Happening this weekend across India'
          : `Happening this weekend in ${city}`;
      }

      const linkEl = document.getElementById('homeBrowseLink');
      if (linkEl) {
        const count = activeEventsList ? activeEventsList.length : 0;
        const countTxt = count > 0 ? ` (${count} Events)` : '';
        linkEl.textContent = isAll
          ? `Explore Full Catalog across India${countTxt} →`
          : `Explore All Events in ${city}${countTxt} →`;
      }

      const browseHeading = document.getElementById('browseMainHeading');
      if (browseHeading) {
        browseHeading.textContent = isAll
          ? 'Browse All Events across India'
          : `Browse All Events in ${city}`;
      }
    }

    function runHomeSearch() {
      const q = document.getElementById('homeSearchInput').value;
      document.getElementById('browseSearchInput').value = q;
      navigateTo('browse');
    }

    function toggleNearMe() {
      nearMeActive = !nearMeActive;
      document.getElementById('nearMeBtn').classList.toggle('active', nearMeActive);
      renderBrowseCards();
      showToast(nearMeActive ? 'Showing events within 15 km 📍' : 'Showing all events');
    }



    function colorizeRainbowTitle(text) {
      const palette = ['#e55039', '#eb984e', '#f6b93b', '#78b833', '#38ada9', '#1e90ff', '#8c7ae6'];
      let colorIndex = 0;
      return (text || '').split('').map(ch => {
        if (ch === ' ') return ' ';
        const c = palette[colorIndex % palette.length];
        colorIndex++;
        return `<span style="color:${c}; text-shadow: 1px 1px 0 #2b2b2b;">${escapeHtml(ch)}</span>`;
      }).join('');
    }

    // ============================================================================
    // EVENT DETAILS, BULLETPROOF CAROUSEL & EMPTY STATES
    // ============================================================================

    // Major Indian City Coordinates Map for Accurate Regional Geolocation
    const INDIAN_CITY_COORDINATES = {
      'ahmedabad':          { lat: 23.022500, lng: 72.571400 },
      'gandhinagar':        { lat: 23.215600, lng: 72.636900 },
      'surat':              { lat: 21.170200, lng: 72.831100 },
      'vadodara':           { lat: 22.307200, lng: 73.181200 },
      'baroda':             { lat: 22.307200, lng: 73.181200 },
      'rajkot':             { lat: 22.303900, lng: 70.802200 },
      'mumbai':             { lat: 19.076000, lng: 72.877700 },
      'bombay':             { lat: 19.076000, lng: 72.877700 },
      'pune':               { lat: 18.520400, lng: 73.856700 },
      'bengaluru':          { lat: 12.971600, lng: 77.594600 },
      'bangalore':          { lat: 12.971600, lng: 77.594600 },
      'chennai':            { lat: 13.082700, lng: 80.270700 },
      'madras':             { lat: 13.082700, lng: 80.270700 },
      'delhi':              { lat: 28.613900, lng: 77.209000 },
      'new delhi':          { lat: 28.613900, lng: 77.209000 },
      'hyderabad':          { lat: 17.385000, lng: 78.486700 },
      'kolkata':            { lat: 22.572600, lng: 88.363900 },
      'calcutta':           { lat: 22.572600, lng: 88.363900 },
      'jaipur':             { lat: 26.912400, lng: 75.787300 },
      'lucknow':            { lat: 26.846700, lng: 80.946200 },
      'kanpur':             { lat: 26.449900, lng: 80.331900 },
      'varanasi':           { lat: 25.317600, lng: 82.973900 },
      'prayagraj':          { lat: 25.435800, lng: 81.846300 },
      'kochi':              { lat: 9.931200,  lng: 76.267300 },
      'cochin':             { lat: 9.931200,  lng: 76.267300 },
      'thiruvananthapuram': { lat: 8.524100,  lng: 76.936600 },
      'chandigarh':         { lat: 30.733300, lng: 76.779400 },
      'indore':             { lat: 22.719600, lng: 75.857700 },
      'bhopal':             { lat: 23.259900, lng: 77.412600 },
      'nagpur':             { lat: 21.145800, lng: 79.088200 },
      'patna':              { lat: 25.594100, lng: 85.137600 },
      'bhubaneswar':        { lat: 20.296100, lng: 85.824500 },
      'goa':                { lat: 15.490900, lng: 73.827800 },
      'panaji':             { lat: 15.490900, lng: 73.827800 },
      'coimbatore':         { lat: 11.016800, lng: 76.955800 },
      'visakhapatnam':      { lat: 17.686800, lng: 83.218500 },
      'guwahati':           { lat: 26.144500, lng: 91.736200 }
    };

    function showNoEventsInDetailsView(city) {
      const cityName = (city === 'all') ? 'All India' : (city || activeBrowsingCity || 'this city');
      const noEventBox = document.getElementById('detailNoEventBox');
      const detailsWrapper = document.querySelector('#view-details .details-wrapper');
      const dotsEl = document.getElementById('detailDotsContainer');
      const titleEl = document.getElementById('detailNoEventCityName');

      if (titleEl) titleEl.textContent = cityName;
      if (noEventBox) noEventBox.classList.remove('hidden');
      if (detailsWrapper) detailsWrapper.style.display = 'none';
      if (dotsEl) dotsEl.innerHTML = '';

      window.currentDetailedEventId = null;
      currentDetailIndex = 0;
      activeEventsList = [];
    }

    function hideNoEventsInDetailsView() {
      const noEventBox = document.getElementById('detailNoEventBox');
      const detailsWrapper = document.querySelector('#view-details .details-wrapper');
      if (noEventBox) noEventBox.classList.add('hidden');
      if (detailsWrapper) detailsWrapper.style.display = 'block';
    }

    async function refreshEventDetailsForCurrentCity() {
      const city = activeBrowsingCity;
      if (!city || city === 'all') {
        try {
          const res = await API.getEvents({ limit: 12 });
          if (res && res.events && res.events.length > 0) {
            activeEventsList = res.events;
            openEventDetailsByIndex(0);
            return;
          }
        } catch (_) {}
        showNoEventsInDetailsView('All India');
        return;
      }

      try {
        const res = await API.getEvents({ limit: 12, city: city });
        if (res && res.events && res.events.length > 0) {
          activeEventsList = res.events;
          openEventDetailsByIndex(0);
          return;
        }
      } catch (_) {}

      // If no events in this city, show the clean empty state message!
      showNoEventsInDetailsView(city);
    }

    function openEventDetailsByIndex(index) {
      if (!activeEventsList || activeEventsList.length === 0) {
        showNoEventsInDetailsView(activeBrowsingCity);
        return;
      }

      hideNoEventsInDetailsView();
      currentDetailIndex = (index + activeEventsList.length) % activeEventsList.length;
      const ev = activeEventsList[currentDetailIndex];
      if (!ev) {
        showNoEventsInDetailsView(activeBrowsingCity);
        return;
      }
      window.currentDetailedEventId = ev.event_id || ev.id;

      document.getElementById('detailRainbowTitle').innerHTML = colorizeRainbowTitle(ev.title);

      const artBox = document.getElementById('detailArtworkBox');
      const detailImgPath = ev.image_url || ev.original_image_url || getEventFallbackImageUrl(ev);
      if (detailImgPath) {
        artBox.innerHTML = `<img src="${escapeHtml(API_BASE + detailImgPath)}" alt="${escapeHtml(ev.title)}" style="width:100%; height:240px; object-fit:cover; border-radius:14px;" onerror="this.onerror=null; this.src='${escapeHtml(API_BASE + getEventFallbackImageUrl(ev))}';"/>`;
      } else {
        artBox.innerHTML = getEventIllustration(ev);
      }

      const numPrice = parseFloat(ev.price);
      const isFree = isNaN(numPrice) || numPrice <= 0 || ev.isFree === true || ev.is_free === true || ev.price === 0 || ev.price === '0' || ev.price === '0.00';
      const priceLabel = isFree ? 'FREE' : `₹${numPrice % 1 === 0 ? numPrice.toFixed(0) : numPrice.toFixed(2)}`;
      document.getElementById('detailPriceBanner').innerHTML = isFree
        ? '🎁 FREE Community Event — No Entry Fee'
        : `🎟️ Paid Event (${priceLabel} per attendee)`;

      const bookBtn = document.getElementById('detailBookBtn');
      if (bookBtn) {
        bookBtn.innerHTML = isFree ? '🎁 Register for Free Pass →' : `🎟️ Book Pass (${priceLabel}) →`;
      }

      const dateStr = ev.start_datetime
        ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { weekday: 'long', year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit' })
        : (ev.fullDate || 'Upcoming Gathering');

      let locStr = '';
      if (typeof ev.location === 'string' && ev.location.trim()) {
        locStr = ev.fullLocation || ev.location.trim();
      } else if (ev.location && typeof ev.location === 'object') {
        const parts = [
          ev.location.venue_name,
          ev.location.locality,
          ev.location.city,
          ev.location.state
        ].filter(Boolean);
        locStr = ev.location.formatted_address || (parts.length > 0 ? parts.join(', ') : (ev.fullLocation || ''));
      } else if (ev.fullLocation) {
        locStr = ev.fullLocation;
      } else if (ev.venue_name) {
        locStr = [ev.venue_name, ev.city, ev.state].filter(Boolean).join(', ');
      }
      if (locStr) {
        locStr = locStr.replace(/^[,\s.-]+|[,\s.-]+$/g, '').trim();
      }
      if (!locStr) {
        const evCityOnly = ev.location?.city || ev.city;
        locStr = evCityOnly ? `Venue to be announced (${evCityOnly})` : 'Venue address to be announced';
      }

      const orgStr = ev.organizer ? (ev.organizer.name || ev.organizer) : 'Community Organizer';

      document.getElementById('detailDateTime').textContent = dateStr;
      document.getElementById('detailLocation').textContent = locStr;
      document.getElementById('detailOrganizer').textContent = orgStr;
      document.getElementById('detailDescription').textContent = ev.description || 'Join us for this community event!';

      // City Context Indicator: Warn if viewing an event from a different city than current active city
      const evCity = (ev.location?.city || ev.city || '').toLowerCase();
      const currentCity = (activeBrowsingCity || '').toLowerCase();
      const contextEl = document.getElementById('detailCityContextBanner');
      if (contextEl) {
        if (currentCity && currentCity !== 'all' && evCity && !evCity.includes(currentCity) && !currentCity.includes(evCity)) {
          const displayEvCity = ev.location?.city || ev.city || 'another city';
          contextEl.style.display = 'block';
          contextEl.innerHTML = `📍 <strong>Notice:</strong> This gathering takes place in <strong>${escapeHtml(displayEvCity)}</strong>. You are currently browsing <strong>${escapeHtml(activeBrowsingCity)}</strong>. <a href="javascript:void(0)" onclick="navigateTo('browse')" style="color:#b71540; font-weight:700; text-decoration:underline;">Browse All ${escapeHtml(activeBrowsingCity)} Events →</a>`;
        } else {
          contextEl.style.display = 'none';
        }
      }

      // Resolve Event Location Coordinates for Interactive Map
      let lat = (ev.location && ev.location.latitude) ? parseFloat(ev.location.latitude) : null;
      let lng = (ev.location && ev.location.longitude) ? parseFloat(ev.location.longitude) : null;

      if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        const vName = (ev.location?.venue_name || ev.venue || ev.title || '').toLowerCase();
        const cName = (ev.location?.city || ev.city || '').toLowerCase().trim();

        if (vName.includes('promenade') || (vName.includes('riverfront') && !vName.includes('event centre') && !vName.includes('flower'))) {
          lat = 23.036500; lng = 72.569500;
        } else if (vName.includes('event centre') || vName.includes('event center')) {
          lat = 23.018500; lng = 72.571400;
        } else if (vName.includes('flower park')) {
          lat = 23.023400; lng = 72.574100;
        } else if (vName.includes('kankaria')) {
          lat = 22.997800; lng = 72.603300;
        } else if (vName.includes('natarani')) {
          lat = 23.048300; lng = 72.570200;
        } else if (vName.includes('adalaj')) {
          lat = 23.166700; lng = 72.580000;
        } else if (vName.includes('ashram')) {
          lat = 23.060500; lng = 72.580100;
        } else if (vName.includes('patang')) {
          lat = 23.027800; lng = 72.576900;
        } else if (vName.includes('vastrapur') || vName.includes('haat')) {
          lat = 23.038100; lng = 72.551200;
        } else if (vName.includes('swaminarayan') || vName.includes('mandir') || vName.includes('heritage pols') || vName.includes('kalupur')) {
          lat = 23.031500; lng = 72.596000;
        } else if (vName.includes('sindhu') || vName.includes('bodakdev')) {
          lat = 23.043500; lng = 72.502800;
        } else if (vName.includes('marine drive')) {
          lat = 18.943800; lng = 72.823100;
        } else if (cName && INDIAN_CITY_COORDINATES[cName]) {
          lat = INDIAN_CITY_COORDINATES[cName].lat;
          lng = INDIAN_CITY_COORDINATES[cName].lng;
        } else if (activeBrowsingCity && activeBrowsingCity !== 'all' && INDIAN_CITY_COORDINATES[activeBrowsingCity.toLowerCase()]) {
          lat = INDIAN_CITY_COORDINATES[activeBrowsingCity.toLowerCase()].lat;
          lng = INDIAN_CITY_COORDINATES[activeBrowsingCity.toLowerCase()].lng;
        }
      }

      // Update OpenStreetMap iframe & Google Maps external link
      const mapCoordsEl = document.getElementById('detailMapCoords');
      const mapIframe = document.getElementById('detailMapIframe');
      const mapExtLink = document.getElementById('detailMapExternalLink');

      if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
        if (mapCoordsEl) {
          mapCoordsEl.textContent = '📍 Map coordinates not specified for this venue';
          delete mapCoordsEl.dataset.lat;
          delete mapCoordsEl.dataset.lng;
        }
        if (mapIframe) mapIframe.style.display = 'none';
        if (mapExtLink) {
          const searchQ = encodeURIComponent([ev.title, locStr].filter(Boolean).join(', ') || 'Event Venue');
          mapExtLink.href = `https://www.google.com/maps/search/?api=1&query=${searchQ}`;
        }
      } else {
        if (mapIframe) {
          mapIframe.style.display = 'block';
          const bboxDeltaLat = 0.007;
          const bboxDeltaLng = 0.010;
          const minLng = (lng - bboxDeltaLng).toFixed(6);
          const minLat = (lat - bboxDeltaLat).toFixed(6);
          const maxLng = (lng + bboxDeltaLng).toFixed(6);
          const maxLat = (lat + bboxDeltaLat).toFixed(6);
          mapIframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${minLng}%2C${minLat}%2C${maxLng}%2C${maxLat}&layer=mapnik&marker=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
        }
        if (mapExtLink) {
          const queryVenue = encodeURIComponent([ev.location?.venue_name || ev.venue || ev.title, ev.location?.city || ev.city].filter(Boolean).join(', ') || 'Venue Location');
          mapExtLink.href = `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(6)},${lng.toFixed(6)}+(${queryVenue})`;
        }
        if (mapCoordsEl) {
          mapCoordsEl.textContent = `📍 Coordinates: ${lat.toFixed(4)}° N, ${lng.toFixed(4)}° E`;
          mapCoordsEl.dataset.lat = lat.toFixed(6);
          mapCoordsEl.dataset.lng = lng.toFixed(6);
        }
      }

      const evId = ev.event_id || ev.id;

      // Second Chance button for completed/cancelled events
      const scBox = document.getElementById('detailSecondChanceBox');
      if (scBox) {
        scBox.style.display = (ev.status === 'Completed' || ev.status === 'Cancelled') ? 'block' : 'none';
        if (ev.status === 'Completed' || ev.status === 'Cancelled') {
          API.getSecondChance(evId).then(res => {
            if (res && res.total !== undefined) {
              const countEl = document.getElementById('detailSecondChanceCount');
              if (countEl) countEl.textContent = `${res.total} Request${res.total === 1 ? '' : 's'}`;
            }
          }).catch(() => {});
        }
      }

      // Load verified reviews
      const revBox = document.getElementById('reviewsList');
      const avgBadge = document.getElementById('detailAvgRatingBadge');
      if (evId) {
        API.getEventReviews(evId).then(res => {
          if (res && res.reviews) {
            if (avgBadge) avgBadge.textContent = res.avg_rating ? `★ ${res.avg_rating} (${res.count})` : '★ 0.0';
            if (revBox) {
              if (res.reviews.length > 0) {
                revBox.innerHTML = res.reviews.map(r => `
                  <div style="border-bottom:1px dashed #ddd; padding:8px 0;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <strong style="color:#f5a623;">${'★'.repeat(Math.max(0, Math.min(5, Number(r.rating) || 0)))}${'☆'.repeat(Math.max(0, 5 - (Number(r.rating) || 0)))} (${Number(r.rating) || 0}/5)</strong>
                      <span style="font-size:0.8rem; color:#888;">${escapeHtml(new Date(r.created_at).toLocaleDateString('en-IN'))}</span>
                    </div>
                    <div style="margin-top:2px; color:#333;">${escapeHtml(r.comment || '')}</div>
                    <div style="font-size:0.8rem; color:#666; margin-top:2px;">— ${escapeHtml(r.reviewer?.name || 'Verified Attendee')}</div>
                  </div>
                `).join('');
              } else {
                revBox.innerHTML = 'No reviews yet. Be the first checked-in attendee to leave one!';
              }
            }
          }
        }).catch(() => {
          if (revBox) revBox.innerHTML = 'No reviews yet. Be the first checked-in attendee to leave one!';
        });
      }

      // Render dots dynamically with active highlight matching current index
      const dotsEl = document.getElementById('detailDots');
      const displayCount = Math.min(activeEventsList.length, 6);
      dotsEl.innerHTML = activeEventsList.slice(0, displayCount).map((_, i) =>
        `<span class="dot ${i === currentDetailIndex ? 'active' : ''}" onclick="openEventDetailsByIndex(${i})"></span>`
      ).join('');

      // Check if current user is the organizer of this event
      const orgBox = document.getElementById('organizerEventControls');
      const orgNotice = document.getElementById('organizerControlsNotice');
      const btnEdit = document.getElementById('btnEditEventDetails');
      const btnCancel = document.getElementById('btnCancelEventDetails');
      const isOrganizerOfThis = Boolean(currentUser && currentUser.role === 'Organizer' && (ev.organizer_id == currentUser.user_id || ev.organizer?.user_id == currentUser.user_id));

      if (orgBox) {
        if (isOrganizerOfThis) {
          orgBox.style.display = 'block';
          const now = new Date();
          const isStartedOrPast = Boolean(ev.status === 'Completed' || (ev.start_datetime && now >= new Date(ev.start_datetime)));
          const isCancelled = Boolean(ev.status === 'Cancelled');

          if (isCancelled) {
            orgNotice.innerHTML = '<span style="color:#b71540; font-weight:700;">⚠️ This event was cancelled. Further edits and cancellations are closed.</span>';
            if (btnEdit) btnEdit.style.display = 'none';
            if (btnCancel) btnCancel.style.display = 'none';
          } else if (isStartedOrPast) {
            orgNotice.innerHTML = '<span style="color:#d35400; font-weight:700;">⚠️ This event has already started or completed. Edits and cancellations are closed.</span>';
            if (btnEdit) btnEdit.style.display = 'none';
            if (btnCancel) btnCancel.style.display = 'none';
          } else {
            orgNotice.innerHTML = 'You can modify event details or cancel before the scheduled event date. <strong style="color:#27ae60;">🛡️ Cancelling will automatically refund 100% of money to all paid attendees.</strong>';
            window.currentDetailedEventId = evId;
            if (btnEdit) {
              btnEdit.style.display = 'inline-block';
              btnEdit.disabled = false;
              btnEdit.onclick = () => openEditEventModal(evId);
            }
            if (btnCancel) {
              btnCancel.style.display = 'inline-block';
              btnCancel.disabled = false;
              btnCancel.onclick = () => promptCancelEvent(evId);
            }
          }
        } else {
          orgBox.style.display = 'none';
        }
      }

      // Reset RSVP buttons
      const btnGoing = document.getElementById('btnRsvpGoing');
      const btnInterested = document.getElementById('btnRsvpInterested');
      const btnSave = document.getElementById('btnRsvpSave');
      if (btnGoing) { btnGoing.classList.remove('active'); btnGoing.innerHTML = 'Going ✓'; }
      if (btnInterested) { btnInterested.classList.remove('active'); btnInterested.innerHTML = 'Interested ⭐'; }
      if (btnSave) { btnSave.classList.remove('active'); btnSave.innerHTML = 'Save 🔖'; }

      // Hide similar events section until user expresses interest
      const simSec = document.getElementById('similarEventsSection');
      if (simSec) simSec.style.display = 'none';

      // Check current user's interaction state if logged in
      if (currentUser && evId) {
        API.getMySaved().then(res => {
          if (res && res.saved_events && res.saved_events.some(s => (s.event_id || s.id) == evId)) {
            if (btnSave) { btnSave.classList.add('active'); btnSave.innerHTML = 'Saved ✓ 🔖'; }
          }
        }).catch(() => {});

        API.getMyBookings().then(res => {
          if (res && res.bookings && res.bookings.some(b => (b.event?.event_id || b.event_id) == evId && b.registration_status !== 'Cancelled')) {
            if (btnGoing) { btnGoing.classList.add('active'); btnGoing.innerHTML = 'Going ✓'; }
          }
        }).catch(() => {});
      }

      const browsePillEl = document.getElementById('detailBrowseMorePill');
      if (browsePillEl) {
        const evCityName = ev.location?.city || ev.city || (activeBrowsingCity !== 'all' ? activeBrowsingCity : null);
        browsePillEl.textContent = evCityName ? `Browse More Events in ${evCityName} →` : 'Explore All Events across India 🇮🇳 →';
      }

      navigateTo('details');
      initDetailMap(lat, lng, ev.title, ev.location?.venue_name || ev.venue || 'Event Venue');
    }

    function openEventDetails(index) {
      if (typeof index === 'number') {
        openEventDetailsByIndex(index);
      } else {
        handleQuickPreviewEventDetails();
      }
    }

    async function handleQuickPreviewEventDetails() {
      const city = activeBrowsingCity || 'Ahmedabad';
      navigateTo('details');

      // 1. If activeEventsList has events for the current city, open the first one!
      const matchingEvents = (activeEventsList || []).filter(ev => {
        if (city === 'all') return true;
        const evCity = (ev.location?.city || ev.city || '').toLowerCase();
        return evCity && (evCity.includes(city.toLowerCase()) || city.toLowerCase().includes(evCity));
      });

      if (matchingEvents.length > 0) {
        activeEventsList = matchingEvents;
        openEventDetailsByIndex(0);
        return;
      }

      // 2. Query events for activeBrowsingCity from backend
      try {
        const res = await API.getEvents({ limit: 12, ...(city === 'all' ? {} : { city }) });
        if (res && res.events && res.events.length > 0) {
          activeEventsList = res.events;
          openEventDetailsByIndex(0);
          return;
        }
      } catch (_) {}

      // 3. If current city has no events, DO NOT SHOW AHMEDABAD!
      showNoEventsInDetailsView(city);
    }

    async function openEventDetailsById(id) {
      navigateTo('details');
      let idx = (activeEventsList || []).findIndex(e => (e.event_id || e.id) == id);
      if (idx !== -1) {
        openEventDetailsByIndex(idx);
        return;
      }
      try {
        const res = await API.getEventById(id);
        const ev = res?.event || res;
        if (ev && (ev.event_id || ev.id)) {
          if (!activeEventsList) activeEventsList = [];
          activeEventsList.push(ev);
          openEventDetailsByIndex(activeEventsList.length - 1);
          return;
        }
      } catch (_) {}
      showToast('Event details not found.');
      showNoEventsInDetailsView(activeBrowsingCity);
    }

    function cycleDetailEvent(step) {
      if (!activeEventsList || activeEventsList.length === 0) return;
      openEventDetailsByIndex(currentDetailIndex + step);
    }

    function showSimilarEvents(currentEv) {
      const sec = document.getElementById('similarEventsSection');
      const grid = document.getElementById('similarEventsGrid');
      if (!sec || !grid) return;

      const currentId = currentEv?.event_id || currentEv?.id;
      const currentCat = (currentEv?.category?.name || currentEv?.category || '').toString().toLowerCase();
      const currentCity = (currentEv?.location?.city || currentEv?.location || activeBrowsingCity || '').toString().toLowerCase();

      const allCandidates = [...activeEventsList];
      EVENTS_DATA.forEach(ed => {
        if (!allCandidates.some(c => (c.event_id || c.id) == (ed.event_id || ed.id))) {
          allCandidates.push(ed);
        }
      });

      const otherEvents = allCandidates.filter(e => (e.event_id || e.id) != currentId);

      const scored = otherEvents.map(e => {
        let score = 0;
        const cat = (e.category?.name || e.category || '').toString().toLowerCase();
        const city = (e.location?.city || e.location || '').toString().toLowerCase();
        if (currentCat && cat && (cat === currentCat || cat.includes(currentCat) || currentCat.includes(cat))) score += 2;
        if (currentCity && city && (city.includes(currentCity) || currentCity.includes(city))) score += 1;
        return { event: e, score };
      });

      scored.sort((a, b) => b.score - a.score);
      const topSimilar = scored.slice(0, 3).map(s => s.event);

      if (topSimilar.length === 0) {
        sec.style.display = 'none';
        return;
      }

      grid.innerHTML = topSimilar.map(ev => {
        const numPrice = parseFloat(ev.price);
        const isFree = isNaN(numPrice) || numPrice <= 0 || ev.isFree === true || ev.is_free === true || ev.price === 0 || ev.price === '0' || ev.price === '0.00';
        const priceText = isFree ? '🎁 FREE' : (numPrice % 1 === 0 ? `₹${numPrice.toFixed(0)}` : `₹${numPrice.toFixed(2)}`);
        const dateStr = ev.start_datetime
          ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
          : (ev.date || 'Upcoming');
        const loc = ev.location
          ? (typeof ev.location === 'object' ? `${ev.location.venue_name || ''}, ${ev.location.city || ''}` : ev.location)
          : (ev.city ? `Venue in ${ev.city}` : 'Venue to be announced');

        let artContent = '';
        const cardImgPath = ev.image_url || ev.original_image_url || getEventFallbackImageUrl(ev);
        if (cardImgPath) {
          artContent = `<img src="${escapeHtml(API_BASE + cardImgPath)}" alt="${escapeHtml(ev.title)}" style="width:100%; height:130px; object-fit:cover; border-radius:10px 10px 0 0; display:block;" onerror="this.onerror=null; this.src='${escapeHtml(API_BASE + getEventFallbackImageUrl(ev))}';"/>`;
        } else {
          artContent = `<div style="height:130px; display:flex; align-items:center; justify-content:center; background:#fbf9f1; border-radius:10px 10px 0 0; overflow:hidden;">${getEventIllustration(ev)}</div>`;
        }

        const evId = Number(ev.event_id || ev.id);
        return `
          <article class="sketch-card event-card" style="cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; background:#fff; border-radius:12px; border:2px solid #22252a; box-shadow:3px 3px 0 #22252a; overflow:hidden;" onclick="openEventDetailsById(${evId})">
            <div>
              ${artContent}
              <div style="padding:10px 12px 6px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <span class="category-tag" style="font-size:0.75rem; padding:2px 6px;">${escapeHtml(ev.category?.name || ev.category || 'Gathering')}</span>
                  <span class="price-tag" style="font-size:0.8rem; font-weight:700; color:${isFree ? '#2e7d32' : '#b71540'};">${escapeHtml(priceText)}</span>
                </div>
                <h4 style="font-family:'Fredoka', cursive; font-size:1.05rem; margin:4px 0; color:#22252a; line-height:1.2;">${escapeHtml(ev.title)}</h4>
                <div style="font-size:0.85rem; color:#666; font-family:'Patrick Hand', cursive;">📅 ${escapeHtml(dateStr)}</div>
                <div style="font-size:0.85rem; color:#666; font-family:'Patrick Hand', cursive; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">📍 ${escapeHtml(loc)}</div>
              </div>
            </div>
            <div style="padding:0 12px 10px;">
              <button class="btn-crayon-yellow" style="width:100%; font-size:0.9rem; padding:5px; border-radius:8px; cursor:pointer;" onclick="event.stopPropagation(); openEventDetailsById(${evId})">
                Explore Gathering →
              </button>
            </div>
          </article>
        `;
      }).join('');

      sec.style.display = 'block';
    }

    async function handleRsvp(actionType) {
      if (!currentUser) {
        showToast('Please log in as an Attendee to RSVP or register!');
        navigateTo('login');
        return;
      }

      const ev = activeEventsList[currentDetailIndex];
      if (!ev) return;
      const evId = ev.event_id || ev.id;

      const btnGoing = document.getElementById('btnRsvpGoing');
      const btnInterested = document.getElementById('btnRsvpInterested');
      const btnSave = document.getElementById('btnRsvpSave');

      if (actionType === 'Saved') {
        const isCurrentlySaved = btnSave && btnSave.classList.contains('active');
        try {
          if (isCurrentlySaved) {
            await API.removeInteract(evId, 'save');
            if (btnSave) {
              btnSave.classList.remove('active');
              btnSave.innerHTML = 'Save 🔖';
            }
            showToast(`Removed "${ev.title}" from saved events.`);
          } else {
            await API.interact(evId, 'save');
            if (btnSave) {
              btnSave.classList.add('active');
              btnSave.innerHTML = 'Saved ✓ 🔖';
            }
            showToast(`Saved "${ev.title}" to your collection! 🔖`);
          }
        } catch (err) {
          showToast(err.message || 'Could not update saved status.');
        }
        return;
      }

      if (actionType === 'Interested') {
        try {
          await API.interact(evId, 'interested');
          if (btnInterested) {
            btnInterested.classList.add('active');
            btnInterested.innerHTML = 'Interested ✓ ⭐';
          }
          showToast(`Marked as Interested in "${ev.title}"! Related gatherings recommended below ⭐`);
          showSimilarEvents(ev);
        } catch (err) {
          showToast(err.message || 'Could not record interest.');
        }
        return;
      }

      if (actionType === 'Going') {
        try {
          await API.interact(evId, 'going');
          if (btnGoing) {
            btnGoing.classList.add('active');
            btnGoing.innerHTML = 'Going ✓';
          }

          const res = await API.registerEvent(evId);

          if (res.requires_payment) {
            showToast(`Added to your bookings! Complete payment of ₹${res.amount} to get your pass.`);
            loadBookings();
            navigateTo('bookings');
            pendingPaymentData = {
              registration_id: res.registration_id,
              amount: res.amount,
              currency: res.currency || 'INR',
              event_title: ev?.title || 'Meetior Event',
              date: document.getElementById('detailDateTime')?.textContent || 'Upcoming Gathering',
              venue: document.getElementById('detailLocation')?.textContent || 'Event Venue'
            };
            openPaymentModal(pendingPaymentData);
            return;
          }

          showToast('🎉 You are Going! Pass confirmed & ready.');
          openPassModal({
            title: ev?.title || 'Meetior Event',
            attendee: currentUser?.name || 'Nevil Sagpariya',
            ticket_no: res.ticket_number || 'MTR-PASS-DEMO',
            date: document.getElementById('detailDateTime').textContent,
            venue: document.getElementById('detailLocation').textContent,
            qr_code: res.qr_code
          });
          loadBookings();
        } catch (err) {
          if (err.message && err.message.toLowerCase().includes('already registered')) {
            showToast('You are already registered! Opening your bookings 🎟️');
            loadBookings();
            navigateTo('bookings');
          } else {
            showToast(err.message || 'Registration failed.');
          }
        }
      }
    }

    let pendingPaymentData = null;

    async function handleEventRegistration() {
      if (!currentUser) {
        showToast('Please log in to register & receive your pass!');
        navigateTo('login');
        return;
      }

      const ev = activeEventsList[currentDetailIndex];
      const evId = ev?.event_id || 1;
      try {
        const res = await API.registerEvent(evId);

        // If paid event, open Razorpay Test Mode checkout
        if (res.requires_payment) {
          pendingPaymentData = {
            registration_id: res.registration_id,
            amount: res.amount,
            currency: res.currency || 'INR',
            event_title: ev?.title || 'Meetior Event',
            date: document.getElementById('detailDateTime')?.textContent || 'Upcoming Gathering',
            venue: document.getElementById('detailLocation')?.textContent || 'Event Venue'
          };
          openPaymentModal(pendingPaymentData);
          return;
        }

        showToast('🎉 Registration Confirmed! Here is your Digital Event Pass.');

        openPassModal({
          title: ev?.title || 'Meetior Event',
          attendee: currentUser?.name || 'Nevil Sagpariya',
          ticket_no: res.ticket_number || 'MTR-PASS-DEMO',
          date: document.getElementById('detailDateTime').textContent,
          venue: document.getElementById('detailLocation').textContent,
          qr_code: res.qr_code
        });
      } catch (err) {
        if (err.message && err.message.includes('already registered')) {
          showToast('You are already registered! Opening your pass 🎟️');
          loadBookings();
          navigateTo('bookings');
        } else {
          showToast(err.message || 'Registration failed.');
        }
      }
    }

    // PER-USER DEMO WALLET & PAYPAL SANDBOX MANAGER (DEMO EXCLUSIVE)
    const ENABLE_DEMO_WALLET = true; // Set to false to disable all demo wallet & sandbox features in production
    function getWalletStorageKey() {
      const uid = currentUser?.user_id || 'guest';
      return `meetior_wallet_user_${uid}`;
    }

    function getWalletHistoryStorageKey() {
      const uid = currentUser?.user_id || 'guest';
      return `meetior_wallet_history_${uid}`;
    }

    function getDemoWalletBalance() {
      const key = getWalletStorageKey();
      const stored = localStorage.getItem(key);
      if (stored === null || isNaN(parseFloat(stored))) {
        // Every attendee gets an automatic free ₹5,000 demo wallet balance on first use
        localStorage.setItem(key, '5000');
        return 5000;
      }
      return parseFloat(stored);
    }

    function setDemoWalletBalance(amt) {
      const key = getWalletStorageKey();
      localStorage.setItem(key, Math.max(0, amt).toFixed(2));
      updateWalletDisplays();
    }

    function getWalletTransactions() {
      try {
        const key = getWalletHistoryStorageKey();
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        return list.filter(t => t.type !== 'reset' && !t.desc?.toLowerCase().includes('reset'));
      } catch (_) { return []; }
    }

    function logWalletTransaction(type, amount, desc, txnId) {
      const key = getWalletHistoryStorageKey();
      const txns = getWalletTransactions();
      txns.unshift({
        type, // 'credit' | 'debit'
        amount: parseFloat(amount).toFixed(2),
        desc,
        txnId: txnId || ('TXN-' + Date.now().toString(36).toUpperCase()),
        date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ', ' + new Date().toLocaleDateString([], { month: 'short', day: 'numeric' })
      });
      if (txns.length > 20) txns.pop();
      localStorage.setItem(key, JSON.stringify(txns));
    }

    function renderWalletHistory() {
      const container = document.getElementById('walletHistoryContainer');
      if (!container) return;
      const txns = getWalletTransactions();
      if (!txns || txns.length === 0) {
        container.innerHTML = '<div style="text-align: center; color: #888; font-size: 0.82rem; padding: 4px 0;">No wallet activity yet. Start with ₹5,000 free demo balance!</div>';
        return;
      }
      container.innerHTML = txns.slice(0, 4).map(t => `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 0; border-bottom: 1px dashed #eee; font-size: 0.82rem;">
          <div>
            <div style="font-weight: 700; color: #333;">${escapeHtml(t.desc)}</div>
            <div style="color: #888; font-size: 0.72rem;">${escapeHtml(t.date)} • ${escapeHtml(t.txnId)}</div>
          </div>
          <div style="font-weight: 800; font-family: var(--font-hand); font-size: 0.95rem; color: ${t.type === 'credit' ? '#27ae60' : (t.type === 'reset' ? '#3b82f6' : '#c0392b')};">
            ${t.type === 'credit' ? '+' : (t.type === 'reset' ? '↺ ' : '-')}₹${escapeHtml(t.amount)}
          </div>
        </div>
      `).join('');
    }

    function openWalletModal() {
      if (!ENABLE_DEMO_WALLET) {
        showToast('Demo wallet is disabled in live production mode.');
        return;
      }
      const bal = getDemoWalletBalance();
      const el = document.getElementById('modalWalletBalanceDisplay');
      if (el) el.textContent = `₹${bal.toFixed(2)}`;
      const nameEl = document.getElementById('modalWalletHolderName');
      if (nameEl) nameEl.textContent = currentUser?.name || 'Attendee';
      renderWalletHistory();
      document.getElementById('walletModal').classList.remove('hidden');
    }

    function closeWalletModal() {
      document.getElementById('walletModal').classList.add('hidden');
    }

    function selectPayPalAmount(val) {
      const input = document.getElementById('paypalTopUpAmount');
      if (input) input.value = val;
    }

    function openPayPalSandboxModal() {
      const amtInput = document.getElementById('paypalTopUpAmount');
      let amt = parseFloat(amtInput?.value || 1000);
      if (isNaN(amt) || amt <= 0) amt = 1000;
      document.getElementById('paypalModalAmountDisplay').textContent = `₹${amt.toFixed(2)}`;
      const buyerEl = document.getElementById('paypalBuyerEmail');
      if (buyerEl) {
        const cleanName = (currentUser?.name || 'student').toLowerCase().replace(/[^a-z0-9]/g, '.');
        buyerEl.textContent = `${cleanName}@sandbox.paypal.com`;
      }
      document.getElementById('paypalSandboxModal').classList.remove('hidden');
    }

    function closePayPalSandboxModal() {
      document.getElementById('paypalSandboxModal').classList.add('hidden');
    }

    function executePayPalSandboxTopUp() {
      const btn = document.getElementById('paypalConfirmPayBtn');
      const amtInput = document.getElementById('paypalTopUpAmount');
      let amt = parseFloat(amtInput?.value || 1000);
      if (isNaN(amt) || amt <= 0) amt = 1000;

      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span>⏳</span> Processing via PayPal Sandbox…';
      }

      setTimeout(() => {
        const simTxnId = 'PAYID-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
        const current = getDemoWalletBalance();
        const updated = current + amt;
        setDemoWalletBalance(updated);

        logWalletTransaction('credit', amt, 'PayPal Sandbox Free Top-Up', simTxnId);

        closePayPalSandboxModal();
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<span>🔒</span> Complete PayPal Demo Payment';
        }

        renderWalletHistory();
        updateWalletDisplays();
        showToast(`🎉 PayPal Sandbox Approved! Added +₹${amt.toFixed(2)} to your wallet! (ID: ${simTxnId})`);
      }, 700);
    }

    function resetDemoWallet(amt = 5000) {
      setDemoWalletBalance(amt);
      const key = getWalletHistoryStorageKey();
      localStorage.removeItem(key);
      renderWalletHistory();
      const el = document.getElementById('modalWalletBalanceDisplay');
      if (el) el.textContent = `₹${amt.toFixed(2)}`;
    }

    function updateWalletDisplays() {
      const bal = getDemoWalletBalance();
      const el = document.getElementById('demoWalletBalanceDisplay');
      if (el) el.textContent = `₹${bal.toFixed(2)}`;
      const modalEl = document.getElementById('modalWalletBalanceDisplay');
      if (modalEl) modalEl.textContent = `₹${bal.toFixed(2)}`;
      const navEl = document.getElementById('navDemoWalletBadge');
      if (navEl) {
        navEl.textContent = `👛 Wallet: ₹${Math.round(bal)}`;
        navEl.style.display = (ENABLE_DEMO_WALLET && currentUser && currentUser.role === 'Attendee') ? 'inline-block' : 'none';
      }
    }

    async function executeDemoWalletPayment(mode = 'Meetior Demo Wallet') {
      if (!pendingPaymentData) return;
      const booking = { ...pendingPaymentData };
      const amount = parseFloat(booking.amount || 0);
      const balance = getDemoWalletBalance();

      if (mode.includes('Wallet') && balance < amount) {
        showToast(`⚠️ Low demo wallet balance (₹${balance.toFixed(2)}). Topping up with +₹2,000 for you!`);
        const updated = balance + 2000;
        setDemoWalletBalance(updated);
        logWalletTransaction('credit', 2000, 'Auto-Topup for Booking');
      }

      const walletBtn = document.getElementById('payWithWalletBtn');
      const upiBtn = document.getElementById('payWithUpiBtn');
      if (walletBtn) { walletBtn.disabled = true; walletBtn.textContent = 'Processing Demo Payment…'; }
      if (upiBtn) upiBtn.disabled = true;

      try {
        const res = await API.payViaDemoWallet({
          registration_id: booking.registration_id,
          payment_mode: mode
        });

        if (mode.includes('Wallet')) {
          setDemoWalletBalance(getDemoWalletBalance() - amount);
          logWalletTransaction('debit', amount, `${booking.event_title || 'Event Pass'} Booking`);
        }

        closePaymentModal();
        openPassModal({
          title: booking.event_title || 'Meetior Event',
          attendee: currentUser?.name || 'Attendee',
          ticket_no: res.ticket_number,
          date: booking.date || '',
          venue: booking.venue || '',
          qr_code: res.qr_code
        });

        loadBookings();
        showToast(`🎉 Payment verified via ${mode}! Your Event Pass is ready! 🎟️`);
      } catch (err) {
        showToast(err.message || 'Demo payment failed. Please try again.');
      } finally {
        if (walletBtn) { walletBtn.disabled = false; walletBtn.innerHTML = '<span>✨</span> Pay via Demo Wallet (Instant 1-Click)'; }
        if (upiBtn) upiBtn.disabled = false;
      }
    }

    function openPaymentModal(data) {
      document.getElementById('payEventTitle').textContent = data.event_title || 'Paid Event Registration';
      document.getElementById('payAmountDisplay').textContent = `₹${parseFloat(data.amount || 0).toFixed(2)}`;
      document.getElementById('payAttendeeName').textContent = currentUser?.name || 'Attendee';
      updateWalletDisplays();
      document.getElementById('paymentModal').classList.remove('hidden');
    }

    function closePaymentModal() {
      document.getElementById('paymentModal').classList.add('hidden');
      pendingPaymentData = null;
    }

    async function executePayment() {
      if (!pendingPaymentData) return;
      const booking = { ...pendingPaymentData };
      const btn = document.getElementById('payConfirmBtn');
      const reset = () => { if (btn) { btn.disabled = false; btn.textContent = '💳 Complete via Razorpay Gateway'; } };
      if (btn) { btn.disabled = true; btn.textContent = 'Preparing checkout…'; }
      try {
        const order = await API.createPaymentOrder(booking.registration_id);
        if (!order.order_id || !order.key_id) throw new Error('Razorpay checkout order could not be created.');

        if (order.is_simulated) {
          if (btn) btn.textContent = 'Processing Test Payment…';
          const verified = await API.verifyPayment({
            registration_id: booking.registration_id,
            razorpay_order_id: order.order_id,
            razorpay_payment_id: order.simulated_payment_id,
            razorpay_signature: order.simulated_signature
          });
          closePaymentModal();
          openPassModal({
            title: booking.event_title || 'Meetior Event',
            attendee: currentUser?.name || '',
            ticket_no: verified.ticket_number,
            date: booking.date || '',
            venue: booking.venue || '',
            qr_code: verified.qr_code
          });
          loadBookings();
          showToast('🎉 Payment verified via Razorpay Test Sandbox! Your event pass is ready.');
          return;
        }

        if (!window.Razorpay) throw new Error('Razorpay checkout is unavailable. Please try again later.');
        const checkout = new window.Razorpay({
          key: order.key_id, amount: order.amount, currency: order.currency || 'INR', order_id: order.order_id,
          name: 'Meetior', description: booking.event_title || 'Event registration',
          prefill: { name: currentUser?.name || '', email: currentUser?.email || '' },
          modal: { ondismiss: reset },
          handler: async (payment) => {
            try {
              const verified = await API.verifyPayment({ registration_id: booking.registration_id, ...payment });
              closePaymentModal();
              openPassModal({ title: booking.event_title || 'Meetior Event', attendee: currentUser?.name || '',
                ticket_no: verified.ticket_number, date: booking.date || '', venue: booking.venue || '', qr_code: verified.qr_code });
              loadBookings();
              showToast('Payment verified. Your event pass is ready.');
            } catch (err) { showToast(err.message || 'Payment could not be verified.'); }
            finally { reset(); }
          }
        });
        checkout.on('payment.failed', () => { showToast('Payment failed. Please try again.'); reset(); });
        checkout.open();
      } catch (err) { showToast(err.message || 'Checkout is unavailable.'); reset(); }
    }

    function promptSecondChance() {
      const msg = prompt('Tell the organizer why you would like another session of this event:');
      if (!msg) return;
      const ev = activeEventsList[currentDetailIndex];
      API.requestSecondChance(ev?.event_id || 1, msg)
        .then(() => {
          showToast('Second Chance request submitted! Organizer notified. ✨');
          openEventDetailsByIndex(currentDetailIndex);
        })
        .catch(err => showToast(err.message || 'Could not submit request.'));
    }

    async function handleReviewSubmit() {
      if (!currentUser) {
        showToast('Please log in to submit a review.');
        navigateTo('login');
        return;
      }
      const ev = activeEventsList[currentDetailIndex];
      const evId = ev?.event_id || ev?.id;
      const rating = parseInt(document.getElementById('reviewRatingSelect').value) || 5;
      const comment = document.getElementById('reviewCommentInput').value.trim();

      try {
        await API.submitReview(evId, rating, comment);
        showToast('Verified review submitted! Thank you! ⭐');
        document.getElementById('reviewCommentInput').value = '';
        openEventDetailsByIndex(currentDetailIndex);
      } catch (err) {
        showToast(err.message || 'Could not submit review. Only checked-in attendees can review.');
      }
    }

    function openReportModal(targetType, targetId) {
      if (!currentUser) {
        showToast('Please log in to report content.');
        navigateTo('login');
        return;
      }
      document.getElementById('reportTargetType').value = targetType || 'event';
      document.getElementById('reportTargetId').value = targetId || '';
      document.getElementById('reportDescriptionInput').value = '';
      document.getElementById('reportModal').classList.remove('hidden');
    }

    function openReportModalForCurrentEvent() {
      const ev = activeEventsList[currentDetailIndex];
      const evId = ev?.event_id || ev?.id;
      openReportModal('event', evId);
    }

    function closeReportModal() {
      document.getElementById('reportModal').classList.add('hidden');
    }

    async function submitEventReport() {
      const target_type = document.getElementById('reportTargetType').value;
      const target_id = document.getElementById('reportTargetId').value;
      const reason = document.getElementById('reportReasonSelect').value;
      const description = document.getElementById('reportDescriptionInput').value;

      try {
        await API.submitReport(target_type, target_id, reason, description);
        showToast('Report submitted for moderation. Thank you! 🚩');
        closeReportModal();
      } catch (err) {
        showToast(err.message || 'Could not submit report.');
      }
    }

    // ============================================================================
    // DIGITAL EVENT PASS MODAL
    // ============================================================================
    function openPassModal(ticket) {
      document.getElementById('passEventTitle').textContent = ticket.title;
      document.getElementById('passAttendeeName').textContent = ticket.attendee || currentUser?.name || 'Attendee';
      document.getElementById('passTicketNo').textContent = ticket.ticket_no || 'MTR-PASS-DEMO';
      document.getElementById('passDateTime').textContent = ticket.date || 'Upcoming';
      const venueStr = ticket.venue || 'Event Venue';
      document.getElementById('passVenue').textContent = venueStr;

      const mapLink = document.getElementById('passMapLink');
      if (mapLink) {
        mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueStr)}`;
      }

      const emailEl = document.getElementById('passDeliveryEmail');
      if (emailEl) emailEl.textContent = currentUser?.email || 'your registered email';
      const phoneEl = document.getElementById('passDeliveryPhone');
      if (phoneEl) phoneEl.textContent = currentUser?.phone_number ? `+91 ${currentUser.phone_number}` : 'your mobile number';

      const qrImg = document.getElementById('passQrImg');
      if (ticket.qr_code) {
        qrImg.src = ticket.qr_code;
      } else {
        qrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent(ticket.ticket_no || 'MEETIOR_TICKET');
      }

      document.getElementById('passModal').classList.remove('hidden');
    }

    function closePassModal() {
      document.getElementById('passModal').classList.add('hidden');
    }

    // ============================================================================
    // MY BOOKINGS & PASSES
    // ============================================================================
    function resumePaymentFromBooking(regId, title, amount, currency, date, venue) {
      pendingPaymentData = {
        registration_id: regId,
        amount: amount,
        currency: currency || 'INR',
        event_title: title || 'Meetior Event',
        date: date || 'Saturday, 7:00 AM',
        venue: venue || 'Event Venue'
      };
      openPaymentModal(pendingPaymentData);
    }

    async function loadBookings() {
      const container = document.getElementById('bookingsContainer');
      container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:20px;">Loading your bookings...</div>';

      try {
        const res = await API.getMyBookings();
        if (res && res.bookings && res.bookings.length > 0) {
          // Check for any refunded bookings (e.g. cancelled by organizer) not yet credited to wallet
          const txns = getWalletTransactions();
          let creditedAny = false;
          res.bookings.forEach(b => {
            const isRefunded = (b.payment?.status === 'Refunded');
            const refundAmt = parseFloat(b.payment?.amount || 0);
            if (isRefunded && refundAmt > 0) {
              const alreadyLogged = txns.some(t => t.desc && t.desc.includes(`(#${b.registration_id})`));
              if (!alreadyLogged) {
                const curBal = getDemoWalletBalance();
                setDemoWalletBalance(curBal + refundAmt);
                logWalletTransaction('credit', refundAmt, `Refund: ${b.event?.title || 'Event Booking'} (#${b.registration_id})`);
                creditedAny = true;
                showToast(`💸 Event cancelled by organizer: ₹${refundAmt.toFixed(2)} refunded to your Demo Wallet! 👛`);
              }
            }
          });
          if (creditedAny) {
            updateWalletDisplays();
          }

          container.innerHTML = res.bookings.map(b => {
            const ev = b.event || {};
            const ticket = b.ticket || {};
            const isCancelled = b.registration_status === 'Cancelled';
            const isPending = b.registration_status === 'Pending';

            const dateStr = ev.start_datetime
              ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { weekday: 'short', month:'short', day:'numeric', hour: '2-digit', minute:'2-digit' })
              : 'Upcoming';
            const venueStr = ev.location?.venue_name || (ev.location?.city ? `Venue in ${ev.location.city}` : (ev.city ? `Venue in ${ev.city}` : 'Event Venue'));

            let statusBadge = '';
            let actionButtons = '';

            const isPaidBooking = Boolean(b.payment && b.payment.status === 'Completed');
            const isRefunded = (b.payment?.status === 'Refunded');

            if (isCancelled) {
              statusBadge = isRefunded
                ? '<span class="status-badge" style="background:#e0f2fe; color:#0369a1; border:1.5px solid #0284c7;">Refunded 💸</span>'
                : '<span class="status-badge" style="background:#fce4e4; color:#b71540; border:1.5px solid #b71540;">Cancelled ❌</span>';
              actionButtons = `
                <div style="padding: 6px 10px; font-weight:700; color:#555; font-size:0.95rem; text-align:center; width:100%; border:1.5px dashed #ccc; border-radius:8px; background:#f9f9f9;">
                  ${isRefunded ? '100% Refund Initiated 💸' : 'Pass Inactive (Cancelled)'}
                </div>
              `;
            } else if (isPending) {
              const priceText = ev.price ? `₹${parseFloat(ev.price).toFixed(2)}` : 'Payment Required';
              statusBadge = `<span class="status-badge" style="background:#fff3cd; color:#856404; border:1.5px solid #ffeeba;">⏳ Payment Pending (${escapeHtml(priceText)})</span>`;
              const safeTitleArg = escapeHtml(JSON.stringify(ev.title || 'Meetior Event'));
              const safeCurrencyArg = escapeHtml(JSON.stringify(ev.currency || 'INR'));
              const safeDateArg = escapeHtml(JSON.stringify(dateStr));
              const safeVenueArg = escapeHtml(JSON.stringify(venueStr));
              actionButtons = `
                <button class="btn-crayon-yellow" style="flex:1; padding:6px 10px; font-size:1rem; cursor:pointer;" onclick="resumePaymentFromBooking(${Number(b.registration_id)}, ${safeTitleArg}, ${Number(ev.price) || 0}, ${safeCurrencyArg}, ${safeDateArg}, ${safeVenueArg})">
                  💳 Complete Payment & Get Pass
                </button>
                <button class="btn-sketch-white" style="padding:6px 10px; font-size:0.95rem; color:#b71540; cursor:pointer;" onclick="cancelBooking(${Number(ev.event_id)}, ${Number(b.registration_id)}, false, 0)">
                  Cancel
                </button>
              `;
            } else {
              // Confirmed
              statusBadge = '<span class="status-badge status-confirmed">Confirmed ✅</span>';

              const now = new Date();
              const eventStartTime = ev.start_datetime ? new Date(ev.start_datetime) : null;
              const eventEndTime = ev.end_datetime ? new Date(ev.end_datetime) : null;
              const isPastOrOngoing = eventStartTime && (now >= eventStartTime || ev.status === 'Completed' || ev.status === 'Ongoing' || (eventEndTime && now >= eventEndTime));
              const msUntilEvent = eventStartTime ? (eventStartTime.getTime() - now.getTime()) : Infinity;
              const hoursUntilEvent = msUntilEvent / (1000 * 60 * 60);
              const isWithin24h = !isPastOrOngoing && (hoursUntilEvent < 24);

              if (isPastOrOngoing) {
                actionButtons = `
                  <button class="btn-crayon-yellow" style="flex:1; padding:6px 12px; font-size:1.05rem; cursor:pointer;" onclick="viewPassFromBooking(${b.registration_id})">
                    🎟️ View Pass
                  </button>
                  <button class="btn-sketch-white" style="padding:6px 10px; font-size:0.85rem; color:#888; border-color:#ccc; cursor:not-allowed;" title="Event has already occurred or started. Cancellation closed." disabled>
                    🔒 Event Ended
                  </button>
                `;
              } else if (isWithin24h) {
                actionButtons = `
                  <button class="btn-crayon-yellow" style="flex:1; padding:6px 12px; font-size:1.05rem; cursor:pointer;" onclick="viewPassFromBooking(${b.registration_id})">
                    🎟️ View Pass
                  </button>
                  <button class="btn-sketch-white" style="padding:6px 10px; font-size:0.85rem; color:#b45309; border-color:#f59e0b; background:#fffbeb; cursor:not-allowed;" title="Cancellation closed: Passes cannot be cancelled within 24 hours of event start." disabled>
                    🔒 Locked (<24h)
                  </button>
                `;
              } else {
                actionButtons = `
                  <button class="btn-crayon-yellow" style="flex:1; padding:6px 12px; font-size:1.05rem; cursor:pointer;" onclick="viewPassFromBooking(${Number(b.registration_id)})">
                    🎟️ View Pass
                  </button>
                  <button class="btn-sketch-white" style="padding:6px 10px; font-size:0.95rem; color:#b71540; cursor:pointer;" title="Cancel registration (${isPaidBooking ? '100% refund' : 'Free pass'})" onclick="cancelBooking(${Number(ev.event_id)}, ${Number(b.registration_id)}, ${isPaidBooking}, ${Number(b.payment?.amount || ev.price || 0)}, ${escapeHtml(JSON.stringify(ev.start_datetime || ''))})">
                    Cancel
                  </button>
                `;
              }
            }

            const ticketNum = ticket.public_ticket_number || (isPending ? 'Payment Pending' : 'Pass Ready');
            const locName = ev.location?.venue_name || (ev.location?.city ? `Venue in ${ev.location.city}` : (ev.city ? `Venue in ${ev.city}` : 'Event Venue'));
            const locQuery = encodeURIComponent(ev.location?.city ? `${locName}, ${ev.location.city}` : (ev.city ? `${locName}, ${ev.city}` : locName));

            return `
              <article class="sketch-box event-card" id="booking-card-${Number(b.registration_id)}" style="transition: all 0.3s ease;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span class="booking-status-badge-wrap">${statusBadge}</span>
                  <small style="font-weight:700;">${escapeHtml(ticketNum)}</small>
                </div>
                <h4>${escapeHtml(ev.title || 'Meetior Event')}</h4>
                <div class="card-meta">📅 ${escapeHtml(dateStr)}</div>
                <div class="card-meta">
                  📍 ${escapeHtml(locName)} · <a href="https://www.google.com/maps/search/?api=1&query=${locQuery}" target="_blank" rel="noopener noreferrer" style="color:#2563eb; text-decoration:underline; font-weight:700;">Maps ↗</a>
                </div>
                <div class="booking-actions" style="display:flex; gap:8px; margin-top:14px;">
                  ${actionButtons}
                </div>
              </article>
            `;
          }).join('');
          return;
        }
      } catch (_) {}

      container.innerHTML = `
        <div class="sketch-box" style="grid-column: 1 / -1; padding: 28px; text-align: center; font-size: 1.25rem;">
          No bookings yet! Browse events and click <strong>"Register & Get Pass"</strong> to receive your QR entry pass.
          <div style="margin-top: 14px;">
            <button class="btn-crayon-yellow" onclick="navigateTo('browse')">Browse Events →</button>
          </div>
        </div>
      `;
    }

    async function viewPassFromBooking(regId) {
      try {
        const res = await API.getMyBookings();
        const b = res.bookings?.find(x => x.registration_id === regId);
        if (b && b.ticket) {
          const tRes = await API.getTicket(b.ticket.ticket_id);
          openPassModal({
            title: b.event?.title || 'Meetior Event',
            attendee: currentUser?.name || 'Attendee',
            ticket_no: b.ticket.public_ticket_number,
            date: b.event?.start_datetime ? new Date(b.event.start_datetime).toLocaleString() : 'Scheduled Date',
            venue: b.event?.location?.venue_name || 'Event Venue',
            qr_code: tRes.qr_code
          });
          return;
        }
      } catch (_) {}
      showToast('Could not load pass details.');
    }

    async function cancelBooking(eventId, regId, isPaid = false, price = 0, startDatetime = '') {
      if (startDatetime) {
        const now = new Date();
        const eventStartTime = new Date(startDatetime);
        if (now >= eventStartTime) {
          showToast('❌ Passes cannot be cancelled after the event has already started or completed.');
          return;
        }
        const hoursUntil = (eventStartTime.getTime() - now.getTime()) / (1000 * 60 * 60);
        if (hoursUntil < 24) {
          showToast('❌ Cancellation closed: Bookings cannot be cancelled within 24 hours of event start.');
          return;
        }
      }

      const confirmPrompt = isPaid
        ? `Are you sure you want to cancel this booking? A 100% refund of ₹${price} will be initiated to your original payment method.`
        : 'Are you sure you want to cancel your registration? Your digital pass will be invalidated.';
      if (!confirm(confirmPrompt)) return;

      // Instant Optimistic UI Update
      const card = document.getElementById(`booking-card-${regId}`);
      if (card) {
        const badgeWrap = card.querySelector('.booking-status-badge-wrap');
        if (badgeWrap) {
          badgeWrap.innerHTML = isPaid 
            ? '<span class="status-badge" style="background:#e0f2fe; color:#0369a1; border:1.5px solid #0284c7;">Refunded 💸</span>'
            : '<span class="status-badge" style="background:#fce4e4; color:#b71540; border:1.5px solid #b71540;">Cancelled ❌</span>';
        }
        const actionsBox = card.querySelector('.booking-actions');
        if (actionsBox) {
          actionsBox.innerHTML = `
            <div style="padding: 6px 10px; font-weight:700; color:#888; font-size:0.95rem; text-align:center; width:100%; border:1.5px dashed #ccc; border-radius:8px; background:#f9f9f9;">
              ${isPaid ? '100% Refund Initiated 💸' : 'Pass Inactive (Cancelled)'}
            </div>
          `;
        }
      }

      showToast(isPaid ? 'Processing cancellation & refund...' : 'Cancelling registration...');

      try {
        const res = await API.cancelRegistration(eventId);
        const refundAmt = parseFloat(res?.refund?.amount || (isPaid ? price : 0) || 0);

        if (refundAmt > 0) {
          const currentBal = getDemoWalletBalance();
          const newBal = currentBal + refundAmt;
          setDemoWalletBalance(newBal);
          const txnId = res?.refund?.refund_id || ('rfnd_' + Date.now());
          logWalletTransaction('credit', refundAmt, `Refund: ${res?.event_title || 'Event Booking'} (#${regId})`, txnId);
          updateWalletDisplays();
          showToast(`💸 Full refund of ₹${refundAmt.toFixed(2)} credited back to your Demo Wallet! 👛`);
        } else {
          showToast(res?.message || 'Registration cancelled.');
        }

        loadBookings();
        loadNotifications();
      } catch (err) {
        showToast(err.message || 'Could not cancel booking.');
        loadBookings();
      }
    }

    // ============================================================================
    // MY SAVED EVENTS
    // ============================================================================
    async function loadSavedEvents() {
      const container = document.getElementById('savedEventsContainer');
      container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:20px;">Loading saved events...</div>';

      try {
        const res = await API.getMySaved();
        if (res && res.saved_events && res.saved_events.length > 0) {
          container.innerHTML = res.saved_events.map((ev, idx) => `
            <article class="sketch-box event-card" id="saved-card-${Number(ev.event_id)}" style="transition: all 0.25s ease;">
              <h4>${escapeHtml(ev.title)}</h4>
              <div class="card-meta">📍 ${escapeHtml(ev.location?.venue_name || (ev.location?.city ? `Venue in ${ev.location.city}` : (ev.city ? `Venue in ${ev.city}` : 'Event Venue')))}</div>
              <div style="display:flex; gap:8px; margin-top:14px;">
                <button class="btn-crayon-yellow" style="flex:1; padding:6px 12px;" onclick="openEventDetailsById(${Number(ev.event_id)})">
                  View →
                </button>
                <button class="btn-sketch-white" style="padding:6px 10px; color:#b71540;" onclick="removeSavedEvent(${Number(ev.event_id)}, this)">
                  Remove
                </button>
              </div>
            </article>
          `).join('');
          return;
        }
      } catch (_) {}

      container.innerHTML = `
        <div class="sketch-box" style="grid-column: 1 / -1; padding: 28px; text-align: center; font-size: 1.25rem;">
          You haven't bookmarked any events yet. Click <strong>"Save 🔖"</strong> on any event card to save it here!
        </div>
      `;
    }

    async function removeSavedEvent(eventId, btnEl) {
      // Instant Optimistic UI Removal
      const card = document.getElementById(`saved-card-${eventId}`) || (btnEl ? btnEl.closest('.event-card') : null);
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
          card.remove();
          const container = document.getElementById('savedEventsContainer');
          if (container && container.querySelectorAll('.event-card').length === 0) {
            container.innerHTML = `
              <div class="sketch-box" style="grid-column: 1 / -1; padding: 28px; text-align: center; font-size: 1.25rem;">
                You haven't bookmarked any events yet. Click <strong>"Save 🔖"</strong> on any event card to save it here!
              </div>
            `;
          }
        }, 220);
      }

      showToast('Removed from saved events.');

      try {
        await API.removeInteract(eventId, 'Save');
      } catch (err) {
        showToast(err.message || 'Could not remove.');
        loadSavedEvents();
      }
    }

    // ============================================================================
    // COMMUNITY DEMAND ENGINE (ACCESSIBLE TO BOTH ATTENDEES & ORGANIZERS)
    // ============================================================================
    let cachedDemandsList = [];
    let currentDemandPage = 1;
    const DEMAND_PAGE_SIZE = 4; // 4 demands per page prevents long scrolling queue

    let currentDemandsCityFilter = 'all';

    function handleDemandFormCityChange(val) {
      currentDemandsCityFilter = val;
      const filterSelect = document.getElementById('demandsCityFilter');
      if (filterSelect) filterSelect.value = val;
      loadDemands(val);
    }

    function handleDemandsCityChange(val) {
      currentDemandsCityFilter = val;
      const formCity = document.getElementById('demandCity');
      if (formCity && val !== 'all') {
        if (![...formCity.options].some(o => o.value.toLowerCase() === val.toLowerCase())) {
          const opt = document.createElement('option');
          opt.value = val;
          opt.textContent = val;
          formCity.appendChild(opt);
        }
        formCity.value = val;
      }
      loadDemands(val);
    }

    async function loadDemands(specifiedCity) {
      const container = document.getElementById('demandsListContainer');
      container.innerHTML = '<div style="padding:20px; text-align:center;">Loading community requests...</div>';

      const filterSelect = document.getElementById('demandsCityFilter');
      const formCitySelect = document.getElementById('demandCity');

      let city = specifiedCity;
      if (city === undefined) {
        if (currentDemandsCityFilter) {
          city = currentDemandsCityFilter;
        } else if (activeBrowsingCity && activeBrowsingCity !== 'all') {
          city = activeBrowsingCity;
        } else if (filterSelect && filterSelect.value) {
          city = filterSelect.value;
        } else if (formCitySelect && formCitySelect.value) {
          city = formCitySelect.value;
        } else {
          city = 'all';
        }
      }

      currentDemandsCityFilter = city;
      if (filterSelect && city && city !== 'all') {
        if (![...filterSelect.options].some(o => o.value.toLowerCase() === city.toLowerCase())) {
          const opt = document.createElement('option');
          opt.value = city;
          opt.textContent = city;
          filterSelect.appendChild(opt);
        }
        filterSelect.value = city;
      } else if (filterSelect) {
        filterSelect.value = city;
      }
      if (formCitySelect && city && city !== 'all') {
        if (![...formCitySelect.options].some(o => o.value.toLowerCase() === city.toLowerCase())) {
          const opt = document.createElement('option');
          opt.value = city;
          opt.textContent = city;
          formCitySelect.appendChild(opt);
        }
        formCitySelect.value = city;
      }

      try {
        const res = await API.getDemands(city);
        if (res && res.demands && res.demands.length > 0) {
          cachedDemandsList = res.demands;
          currentDemandPage = 1;
          renderDemandsPage();
          return;
        }
      } catch (_) {}

      cachedDemandsList = [];
      const cityLabel = (city && city !== 'all') ? ` in ${escapeHtml(city)}` : '';
      container.innerHTML = `<div class="sketch-box" style="padding:24px; text-align:center; font-family:var(--font-hand); font-size:1.2rem; background:#fffdf5;">🌱 No demands found${cityLabel} yet! Be the first to request an event using the form on the left 👈</div>`;
      const paginationBar = document.getElementById('demandsPaginationBar');
      if (paginationBar) {
        paginationBar.innerHTML = '';
        paginationBar.style.display = 'none';
      }
    }

    function renderDemandsPage() {
      const container = document.getElementById('demandsListContainer');
      if (!container) return;

      if (!cachedDemandsList || cachedDemandsList.length === 0) {
        const cityLabel = (currentDemandsCityFilter && currentDemandsCityFilter !== 'all') ? ` in ${escapeHtml(currentDemandsCityFilter)}` : '';
        container.innerHTML = `<div class="sketch-box" style="padding:24px; text-align:center; font-family:var(--font-hand); font-size:1.2rem; background:#fffdf5;">🌱 No demands found${cityLabel} yet! Be the first to request an event using the form on the left 👈</div>`;
        renderDemandsPagination(0, 1, 1);
        return;
      }

      const totalItems = cachedDemandsList.length;
      const totalPages = Math.ceil(totalItems / DEMAND_PAGE_SIZE);
      if (currentDemandPage > totalPages) currentDemandPage = totalPages;
      if (currentDemandPage < 1) currentDemandPage = 1;

      const startIndex = (currentDemandPage - 1) * DEMAND_PAGE_SIZE;
      const pageDemands = cachedDemandsList.slice(startIndex, startIndex + DEMAND_PAGE_SIZE);

      container.innerHTML = pageDemands.map(d => {
        const encTitle = escapeHtml(encodeURIComponent(d.title || '').replace(/'/g, '%27'));
        const encCity = escapeHtml(encodeURIComponent(d.city || '').replace(/'/g, '%27'));
        const encLoc = escapeHtml(encodeURIComponent(d.preferred_location || '').replace(/'/g, '%27'));
        const hostBtn = `<button class="btn-sketch-white" style="padding:4px 12px; font-size:1rem; border-color:#2e7d32; color:#2e7d32; cursor:pointer;" onclick="hostEventFromDemand('${encTitle}', '${encCity}', '${encLoc}', ${Number(d.category_id) || 3})">
               🚀 Host Event →
             </button>`;

        const supportedBadge = d.user_is_supporting
          ? `<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#81c784; font-size:0.88rem; padding:4px 10px;">✓ Supported</span>`
          : `<button class="btn-crayon-yellow" style="padding:4px 14px; font-size:1.05rem;" onclick="supportDemand(${Number(d.demand_id)})">
               + Support This!
             </button>`;

        return `
          <div class="demand-item-box">
            <div class="demand-header-row">
              <strong style="font-size: 1.25rem;">${escapeHtml(d.title)}</strong>
              <span class="status-badge status-confirmed">${escapeHtml(d.status)}</span>
            </div>
            <p style="font-size: 1.05rem; margin: 4px 0;">${escapeHtml(d.description || 'Community requested meetup')}</p>
            <div style="font-size: 0.95rem;">
              📍 ${escapeHtml(d.preferred_location || d.city)} · 👤 Requested by ${escapeHtml(d.creator?.name || 'Local Member')}
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:8px; flex-wrap:wrap; gap:8px;">
              <span style="font-size: 1.15rem; font-weight:700; color:#b71540;">
                🔥 ${Number(d.supporter_count) || 1} Supporter${(Number(d.supporter_count) || 1) === 1 ? '' : 's'}
              </span>
              <div style="display:flex; gap:8px; align-items:center;">
                ${hostBtn}
                ${supportedBadge}
              </div>
            </div>
          </div>
        `;
      }).join('');

      renderDemandsPagination(totalItems, currentDemandPage, totalPages);
    }

    function renderDemandsPagination(totalItems, currentPage, totalPages) {
      const bar = document.getElementById('demandsPaginationBar');
      if (!bar) return;

      if (totalItems === 0 || totalPages <= 1) {
        bar.innerHTML = totalItems > 0 
          ? `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #555;">✨ Showing all ${totalItems} community demand${totalItems === 1 ? '' : 's'}</span>`
          : '';
        bar.style.display = totalItems > 0 ? 'flex' : 'none';
        return;
      }

      bar.style.display = 'flex';
      let html = `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #444; margin-right: 4px;">Page:</span>`;

      const prevDisabled = (currentPage === 1) ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num" ${prevDisabled} onclick="selectDemandPage(${currentPage - 1})">◀ Prev</button>`;

      for (let p = 1; p <= totalPages; p++) {
        const isActive = (p === currentPage) ? 'active' : '';
        html += `<button class="page-num ${isActive}" onclick="selectDemandPage(${p})">${p}</button>`;
      }

      const nextDisabled = (currentPage === totalPages) ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num" ${nextDisabled} onclick="selectDemandPage(${currentPage + 1})">Next ▶</button>`;

      bar.innerHTML = html;
    }

    function selectDemandPage(pageNum) {
      if (!cachedDemandsList || cachedDemandsList.length === 0) return;
      const totalPages = Math.ceil(cachedDemandsList.length / DEMAND_PAGE_SIZE);
      if (pageNum < 1 || pageNum > totalPages) return;
      currentDemandPage = pageNum;
      renderDemandsPage();
      const container = document.getElementById('demandsListContainer');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    function hostEventFromDemand(title, city, location, categoryId) {
      const decTitle = decodeURIComponent(title || '');
      const decCity = decodeURIComponent(city || 'Ahmedabad');
      const decLoc = decodeURIComponent(location || '');

      // Ensure user has Organizer permissions to host an event
      if (!currentUser) {
        showToast('⚠️ Please log in with an Organizer account to host an event.');
        navigateTo('login');
        return;
      }
      if (currentUser.role !== 'Organizer') {
        showToast('⚠️ Organizer account required to host an event from a community demand.');
        navigateTo('login');
        return;
      }

      navigateTo('create');

      setTimeout(() => {
        initCreateEventMap();

        // 1. Populate Event Title
        const titleEl = document.getElementById('ceTitle');
        if (titleEl) {
          titleEl.value = decTitle;
          titleEl.dispatchEvent(new Event('input'));
        }

        // 2. Resolve Landmark / Location Match
        const searchComb = `${decLoc} ${decCity}`.toLowerCase();
        let matchedLm = KNOWN_LANDMARKS.find(lm => {
          const nameLower = lm.name.toLowerCase();
          const cityLower = lm.city.toLowerCase();
          if (searchComb.includes(nameLower) || nameLower.includes(searchComb)) return true;
          if (lm.key && searchComb.includes(lm.key.replace('_', ' '))) return true;
          if ((searchComb.includes('kalupur') || searchComb.includes('pols') || searchComb.includes('manek')) && lm.key === 'swaminarayan_gate') return true;
          if (searchComb.includes('chandni chowk') && lm.key === 'delhi_chandni_chowk') return true;
          if ((searchComb.includes('connaught') || searchComb.includes('cp') || searchComb.includes('central park')) && lm.key === 'delhi_cp') return true;
          if (searchComb.includes('hauz khas') && lm.key === 'delhi_hauzkhas') return true;
          if (searchComb.includes('lodhi') && lm.key === 'delhi_lodhi') return true;
          if (searchComb.includes('marine drive') && lm.key === 'mumbai_marinedrive') return true;
          if (searchComb.includes('bandstand') && lm.key === 'mumbai_bandstand') return true;
          if (searchComb.includes('cubbon') && lm.key === 'bengaluru_cubbon') return true;
          if (searchComb.includes('riverfront') && lm.key === 'sabarmati_promenade') return true;
          if (searchComb.includes('kankaria') && lm.key === 'kankaria_gate1') return true;
          if (searchComb.includes('vastrapur') && lm.key === 'vastrapur_lake') return true;
          if (searchComb.includes('adalaj') && lm.key === 'adalaj_stepwell') return true;
          if (searchComb.includes('koba') && lm.key === 'koba_circle') return true;
          if (searchComb.includes('tapi') && lm.key === 'tapi_riverfront') return true;
          if (searchComb.includes('dumas') && lm.key === 'dumas_promenade') return true;
          return false;
        });

        const cityEl = document.getElementById('ceCityInput');
        const locEl = document.getElementById('ceLocation');
        const distEl = document.getElementById('ceDistrictInput');
        const pinEl = document.getElementById('cePincode');

        if (matchedLm) {
          if (cityEl) cityEl.value = matchedLm.city;
          if (locEl) locEl.value = decLoc || matchedLm.name;
          if (distEl) distEl.value = matchedLm.district;
          if (pinEl) pinEl.value = matchedLm.pincode;
          setCeState(matchedLm.state);

          if (ceMap) {
            ceMap.flyTo([matchedLm.lat, matchedLm.lng], 15, { duration: 0.8 });
          }
          setCreateEventPin(matchedLm.lat, matchedLm.lng, false, matchedLm.pincode);

          const mapSearchEl = document.getElementById('ceMapSearchInput');
          if (mapSearchEl) mapSearchEl.value = `${matchedLm.name}, ${matchedLm.city}`;
        } else {
          if (cityEl) cityEl.value = decCity;
          if (locEl) locEl.value = decLoc || decCity;
          if (distEl) distEl.value = decCity;
          
          const defaultState = CITY_TO_STATE_MAP[decCity.toLowerCase()] || decCity;
          setCeState(defaultState);

          const defaultPin = CITY_DEFAULT_PINS[decCity.toLowerCase()] || '';
          if (pinEl && defaultPin) pinEl.value = defaultPin;

          const searchTarget = decLoc ? `${decLoc}, ${decCity}` : decCity;
          const mapSearchEl = document.getElementById('ceMapSearchInput');
          if (mapSearchEl) mapSearchEl.value = searchTarget;

          if (typeof searchLocationOnMap === 'function') {
            searchLocationOnMap(searchTarget);
          }
        }

        // 3. Category Mapping
        const catEl = document.getElementById('ceCategory');
        if (catEl) {
          const catMap = {
            1: 'Music',
            2: 'Food',
            3: 'Art',
            4: 'Heritage',
            5: 'Outdoors',
            6: 'Carnival',
            7: 'Outdoors',
            8: 'Art',
            9: 'Art'
          };
          if (catMap[categoryId]) catEl.value = catMap[categoryId];
        }

        showToast(`✨ Demand copied! Pick event date, time & publish.`);
      }, 250);
    }

    async function handleDemandSubmit(e) {
      e.preventDefault();
      if (!currentUser) {
        showToast('Please log in to submit an event demand.');
        navigateTo('login');
        return;
      }

      const title = document.getElementById('demandTitle').value.trim();
      const category_id = parseInt(document.getElementById('demandCategory').value);
      const city = document.getElementById('demandCity').value;
      const preferred_location = document.getElementById('demandLocation').value.trim();
      const description = document.getElementById('demandDesc').value.trim();

      try {
        await API.createDemand({ title, category_id, city, preferred_location, description });
        showToast('Event demand posted! Organizers and community members can now see and support it.');
        document.getElementById('demandTitle').value = '';
        document.getElementById('demandDesc').value = '';
        loadDemands(city);
      } catch (err) {
        showToast(err.message || 'Could not post demand.');
      }
    }

    async function supportDemand(demandId) {
      if (!currentUser) {
        showToast('Please log in to support event demands.');
        navigateTo('login');
        return;
      }

      try {
        await API.supportDemand(demandId);
        showToast('Supported! Your vote has been recorded. 🔥');
        const res = await API.getDemands(currentDemandsCityFilter);
        if (res && res.demands) {
          cachedDemandsList = res.demands;
          renderDemandsPage();
        }
      } catch (err) {
        showToast(err.message || 'Could not support demand.');
      }
    }

    // ============================================================================
    // ORGANIZER QR SCANNER & CHECK-IN
    // ============================================================================
    let activeCameraStream = null;

    async function loadScannerEvents() {
      const select = document.getElementById('scannerEventSelect');
      select.innerHTML = '<option value="">Loading your organized events...</option>';

      try {
        const res = await API.getMyOrganizedEvents();
        if (res && res.events && res.events.length > 0) {
          select.innerHTML = res.events.map(e => `
            <option value="${Number(e.event_id)}">${escapeHtml(e.title)} (${escapeHtml(e.status)})</option>
          `).join('');
          loadScannerAttendance();
          return;
        }
      } catch (_) {}

      select.innerHTML = '<option value="1">Sabarmati Riverfront Walk (Sample Event)</option>';
      loadScannerAttendance();
    }

    async function loadScannerAttendance() {
      const eventId = document.getElementById('scannerEventSelect').value || 1;
      try {
        const res = await API.getAttendance(eventId);
        if (res && res.attendance) {
          document.getElementById('attendanceCount').textContent = res.total_checkins || res.attendance.length;
          const tbody = document.getElementById('attendanceTableBody');
          if (res.attendance.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#777;">No check-ins yet for this session.</td></tr>';
          } else {
            tbody.innerHTML = res.attendance.map(a => `
              <tr>
                <td><strong>${escapeHtml(a.attendee?.name || 'Verified Attendee')}</strong></td>
                <td><code>${escapeHtml(a.ticket_number || 'N/A')}</code></td>
                <td>${escapeHtml(new Date(a.checked_in_at).toLocaleTimeString())}</td>
              </tr>
            `).join('');
          }
        }
      } catch (_) {}
    }

    let liveScanRafId = null;
    const scanCanvas = document.createElement('canvas');
    const scanCtx = scanCanvas.getContext('2d', { willReadFrequently: true });

    function startLiveScanLoop() {
      const video = document.getElementById('scannerVideo');
      if (!activeCameraStream || !video) return;

      function checkFrame() {
        if (!activeCameraStream) return;
        if (video.readyState >= 2 && video.videoWidth > 0 && video.videoHeight > 0) {
          scanCanvas.width = video.videoWidth;
          scanCanvas.height = video.videoHeight;
          scanCtx.drawImage(video, 0, 0, scanCanvas.width, scanCanvas.height);
          const imgData = scanCtx.getImageData(0, 0, scanCanvas.width, scanCanvas.height);
          if (typeof window.jsQR === 'function') {
            const code = window.jsQR(imgData.data, imgData.width, imgData.height, {
              inversionAttempts: 'dontInvert'
            });
            if (code && code.data && code.data.trim()) {
              showToast('✅ QR Code detected from live camera!');
              verifyScannedToken(code.data.trim());
              toggleCameraScanner();
              return;
            }
          }
        }
        liveScanRafId = requestAnimationFrame(checkFrame);
      }
      liveScanRafId = requestAnimationFrame(checkFrame);
    }

    async function toggleCameraScanner() {
      const video = document.getElementById('scannerVideo');
      const btn = document.getElementById('btnToggleCam');
      const placeholder = document.getElementById('scannerPlaceholderMsg');

      if (activeCameraStream) {
        if (liveScanRafId) {
          cancelAnimationFrame(liveScanRafId);
          liveScanRafId = null;
        }
        activeCameraStream.getTracks().forEach(t => t.stop());
        activeCameraStream = null;
        video.srcObject = null;
        btn.textContent = '📷 Start Live Camera';
        placeholder.style.display = 'block';
        return;
      }

      // Try live camera stream if available in this browser context
      if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
          });
          activeCameraStream = stream;
          video.srcObject = stream;
          btn.textContent = '⏹ Stop Camera';
          placeholder.style.display = 'none';
          showToast('Live camera active! Point at attendee QR code 📷');
          startLiveScanLoop();
          return;
        } catch (camErr) {
          console.warn('Live getUserMedia error or denied:', camErr);
        }
      }

      // If live camera is blocked (e.g. mobile browser accessing over HTTP IP), seamlessly launch mobile camera photo snapshot!
      showToast('Live video blocked on mobile HTTP. Opening mobile camera to snap QR... 📸');
      const mobileInput = document.getElementById('mobileQrFileInput');
      if (mobileInput) {
        mobileInput.click();
      }
    }

    function handleQrFileSelected(input) {
      if (!input.files || !input.files[0]) return;
      const file = input.files[0];
      showToast('Reading QR code from camera photo... ⏳');
      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          const maxDim = 1200;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
            else { w = Math.round(w * maxDim / h); h = maxDim; }
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, w, h);
          const imgData = ctx.getImageData(0, 0, w, h);
          if (typeof window.jsQR === 'function') {
            const code = window.jsQR(imgData.data, imgData.width, imgData.height);
            if (code && code.data && code.data.trim()) {
              showToast('✅ QR Code decoded successfully!');
              verifyScannedToken(code.data.trim());
            } else {
              showToast('❌ Could not read QR code. Hold camera closer and ensure QR code is in focus.');
            }
          } else {
            showToast('QR decoder ready. Please try scanning again.');
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
      input.value = '';
    }

    async function verifyScannedToken(token) {
      if (!token || !token.trim()) {
        showToast('Please enter a ticket number or QR token.');
        return;
      }
      const eventSelect = document.getElementById('scannerEventSelect');
      const eventId = eventSelect ? (eventSelect.value || 1) : 1;
      const resultBox = document.getElementById('scanResultBox');
      resultBox.classList.remove('hidden', 'scan-result-success', 'scan-result-duplicate', 'scan-result-error');

      try {
        const res = await API.checkIn(eventId, token.trim());
        resultBox.classList.add('scan-result-success');
        resultBox.innerHTML = `
          ✅ <strong>Entry Allowed ✓</strong><br>
          Attendee: <strong>${escapeHtml(res.attendee || 'Verified Attendee')}</strong><br>
          <small>Ticket: <code>${escapeHtml(res.ticket_number || token.trim())}</code></small>
          ${res.event_title ? `<br><small style="color:#0984e3; font-weight:600;">Event: ${escapeHtml(res.event_title)}</small>` : ''}
        `;
        if (res.event_id && eventSelect && eventSelect.value != res.event_id) {
          eventSelect.value = res.event_id;
        }
        loadScannerAttendance();
      } catch (err) {
        if (err.message && err.message.includes('Already checked in')) {
          resultBox.classList.add('scan-result-duplicate');
          resultBox.innerHTML = `⚠️ <strong>Already Checked In</strong><br>${escapeHtml(err.message)}`;
        } else {
          resultBox.classList.add('scan-result-error');
          resultBox.innerHTML = `❌ <strong>Invalid Ticket</strong><br>${escapeHtml(err.message)}`;
        }
      }
    }

    function simulateScan() {
      const sampleToken = 'test_qr_token_' + Math.random().toString(36).substring(7);
      document.getElementById('manualTokenInput').value = sampleToken;
      showToast('Simulating attendee pass scan...');
      verifyScannedToken(sampleToken);
    }

    // ============================================================================
    // USER PROFILE VIEW
    // ============================================================================
    async function loadProfile() {
      if (!currentUser) {
        navigateTo('login');
        return;
      }

      document.getElementById('profileNameHeading').textContent = currentUser.name || 'User';
      document.getElementById('profileEmailVal').textContent = currentUser.email || 'user@meetior.in';
      const phoneDisplayEl = document.getElementById('profilePhoneVal');
      if (phoneDisplayEl) {
        phoneDisplayEl.textContent = currentUser.phone_number ? `+91 ${currentUser.phone_number}` : 'Not provided';
      }
      document.getElementById('profileCityVal').textContent = currentUser.city || 'Ahmedabad';
      document.getElementById('profileDistrictVal').textContent = currentUser.district || currentUser.city || 'Ahmedabad';
      document.getElementById('profileStateVal').textContent = currentUser.state || 'Gujarat';
      document.getElementById('profilePincodeVal').textContent = currentUser.pincode || 'N/A';
      document.getElementById('profileRoleVal').textContent = currentUser.role || 'Attendee';

      const memberDate = currentUser.created_at ? new Date(currentUser.created_at).toLocaleDateString('en-IN', { month:'long', year:'numeric' }) : 'October 2026';
      const memberSinceEl = document.getElementById('profileMemberSinceVal');
      if (memberSinceEl) memberSinceEl.textContent = memberDate;

      const badge = document.getElementById('profileRoleBadge');
      badge.textContent = currentUser.role || 'Attendee';
      badge.className = (currentUser.role === 'Organizer') ? 'status-badge status-valid' : 'status-badge status-confirmed';

      document.getElementById('profileAvatarIcon').textContent = (currentUser.role === 'Organizer') ? '🗓️' : '👤';
      document.getElementById('profileEditName').value = currentUser.name || '';
      const editEmailEl = document.getElementById('profileEditEmail');
      if (editEmailEl) editEmailEl.value = currentUser.email || '';
      const editPhoneEl = document.getElementById('profileEditPhone');
      if (editPhoneEl) editPhoneEl.value = currentUser.phone_number || '';
      document.getElementById('profileEditCity').value = currentUser.city || 'Ahmedabad';

      // Organizer Revenue Quick Access Banner in Profile
      const orgBox = document.getElementById('organizerProfileRevenueBox');
      if (orgBox) {
        if (currentUser.role === 'Organizer') {
          orgBox.style.display = 'block';
          API.getOrganizerPayments().then(res => {
            if (res && res.success) {
              const grossSales = parseFloat(res.gross_revenue !== undefined ? res.gross_revenue : (res.total_revenue || 0));
              const feePercent = parseFloat(res.commission_percent || 5.0);
              const feeAmount = parseFloat(res.platform_fee !== undefined ? res.platform_fee : (grossSales * (feePercent / 100)));
              const netEarnings = parseFloat(res.net_earnings !== undefined ? res.net_earnings : (grossSales - feeAmount));
              const totalAttendees = (res.total_attendees !== undefined)
                ? res.total_attendees
                : ((res.total_paid_bookings || 0) + (res.total_free_passes || 0));

              const profGross = document.getElementById('profileGrossDisplay');
              const profFee = document.getElementById('profileFeeDisplay');
              const profFeeLabel = document.getElementById('profileFeeLabel');
              const profNet = document.getElementById('profileNetDisplay');
              const profRev = document.getElementById('profileRevenueDisplay');
              const profTkt = document.getElementById('profileTicketsDisplay');
              const profNotice = document.getElementById('profileFeeNotice');

              if (profGross) profGross.textContent = `₹${grossSales.toFixed(2)}`;
              if (profFee) profFee.textContent = `-₹${feeAmount.toFixed(2)}`;
              if (profFeeLabel) profFeeLabel.textContent = `Platform Fee (${feePercent.toFixed(1)}%)`;
              if (profNet) profNet.textContent = `₹${netEarnings.toFixed(2)}`;
              if (profRev) profRev.textContent = `₹${netEarnings.toFixed(2)}`;
              if (profTkt) profTkt.textContent = totalAttendees;
              if (profNotice) profNotice.textContent = `ℹ️ Meetior platform commission (${feePercent.toFixed(1)}%) is auto-deducted from paid ticket sales at payout settlement.`;
            }
          }).catch(() => {});
        } else {
          orgBox.style.display = 'none';
        }
      }
    }

    // ============================================================================
    // DEDICATED ORGANIZER REVENUE & TICKET SALES HUB (PAGINATED & SEARCHABLE)
    // ============================================================================
    let allOrganizerRevenueList = [];
    let filteredOrganizerRevenueList = [];
    let currentRevenuePage = 1;
    const REVENUE_PAGE_SIZE = 5;

    async function loadOrganizerRevenuePage() {
      if (!currentUser || currentUser.role !== 'Organizer') {
        showToast('Organizer access required to view Revenue Hub.');
        navigateTo('home');
        return;
      }

      const tbody = document.getElementById('revenuePaymentsTableBody');
      if (tbody) {
        tbody.innerHTML = '<tr><td colspan="6" style="padding: 20px; text-align: center; color: #777;">Loading financial transactions and passes... ⏳</td></tr>';
      }

      try {
        const res = await API.getOrganizerPayments();
        if (res && res.success) {
          const grossSales = parseFloat(res.gross_revenue !== undefined ? res.gross_revenue : (res.total_revenue || 0));
          const feePercent = parseFloat(res.commission_percent || 5.0);
          const feeAmount = parseFloat(res.platform_fee !== undefined ? res.platform_fee : (grossSales * (feePercent / 100)));
          const netEarnings = parseFloat(res.net_earnings !== undefined ? res.net_earnings : (grossSales - feeAmount));
          const totalRefunded = parseFloat(res.total_refunded || 0);

          const totalAttendees = (res.total_attendees !== undefined)
            ? res.total_attendees
            : ((res.total_paid_bookings || 0) + (res.total_free_passes || 0));

          const grossEl = document.getElementById('revGrossSales');
          const feeEl = document.getElementById('revPlatformFee');
          const feeLabel = document.getElementById('revFeeLabel');
          const netEl = document.getElementById('revNetEarnings');
          const revEl = document.getElementById('revTotalRevenue');
          const tktEl = document.getElementById('revTotalTickets');
          const refEl = document.getElementById('revTotalRefunded');
          const brkEl = document.getElementById('revAttendeesBreakdown');
          const paidBrkEl = document.getElementById('revPaidPassesBreakdown');
          const refBrkEl = document.getElementById('revRefundsBreakdown');
          const noticeRate = document.getElementById('revNoticeRate');

          if (grossEl) grossEl.textContent = `₹${grossSales.toFixed(2)}`;
          if (feeEl) feeEl.textContent = `-₹${feeAmount.toFixed(2)}`;
          if (feeLabel) feeLabel.textContent = `Platform Fee (${feePercent.toFixed(1)}%)`;
          if (netEl) netEl.textContent = `₹${netEarnings.toFixed(2)}`;
          if (revEl) revEl.textContent = `₹${netEarnings.toFixed(2)}`;
          if (tktEl) tktEl.textContent = totalAttendees;
          if (refEl) refEl.textContent = `₹${totalRefunded.toFixed(2)}`;
          if (brkEl) brkEl.textContent = `${res.total_paid_bookings || 0} Paid • ${res.total_free_passes || 0} Free Passes`;
          if (paidBrkEl) paidBrkEl.textContent = `${res.total_paid_bookings || 0} Paid Booking${res.total_paid_bookings === 1 ? '' : 's'}`;
          if (refBrkEl) refBrkEl.textContent = `${res.total_refunded_bookings || 0} Refunded Booking${res.total_refunded_bookings === 1 ? '' : 's'}`;
          if (noticeRate) noticeRate.textContent = `${feePercent.toFixed(1)}% platform service fee`;

          // Mirror into Organizer Profile Snapshot
          const profGross = document.getElementById('profileGrossDisplay');
          const profFee = document.getElementById('profileFeeDisplay');
          const profFeeLabel = document.getElementById('profileFeeLabel');
          const profNet = document.getElementById('profileNetDisplay');
          const profRev = document.getElementById('profileRevenueDisplay');
          const profTkt = document.getElementById('profileTicketsDisplay');
          const profNotice = document.getElementById('profileFeeNotice');

          if (profGross) profGross.textContent = `₹${grossSales.toFixed(2)}`;
          if (profFee) profFee.textContent = `-₹${feeAmount.toFixed(2)}`;
          if (profFeeLabel) profFeeLabel.textContent = `Platform Fee (${feePercent.toFixed(1)}%)`;
          if (profNet) profNet.textContent = `₹${netEarnings.toFixed(2)}`;
          if (profRev) profRev.textContent = `₹${netEarnings.toFixed(2)}`;
          if (profTkt) profTkt.textContent = totalAttendees;
          if (profNotice) profNotice.textContent = `ℹ️ Meetior platform commission (${feePercent.toFixed(1)}%) is auto-deducted from paid ticket sales at payout settlement.`;

          allOrganizerRevenueList = Array.isArray(res.payments) ? res.payments : [];
          currentRevenuePage = 1;
          handleRevenueFilterChange();
          return;
        }
        throw new Error(res.message || 'Failed to load revenue transactions.');
      } catch (err) {
        if (tbody) {
          tbody.innerHTML = `<tr><td colspan="6" style="padding: 24px; text-align: center; color: #b71540;">Could not load transactions: ${escapeHtml(err.message || 'Error')}</td></tr>`;
        }
      }
    }

    // Backward compatibility wrapper
    async function loadOrganizerPayments() {
      return loadOrganizerRevenuePage();
    }

    function handleRevenueFilterChange() {
      const searchInput = document.getElementById('revenueSearchInput');
      const statusFilter = document.getElementById('revenueStatusFilter');

      const term = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const status = statusFilter ? statusFilter.value : 'all';

      filteredOrganizerRevenueList = allOrganizerRevenueList.filter(item => {
        if (status === 'Completed' && item.status !== 'Completed') return false;
        if (status === 'Refunded' && item.status !== 'Refunded') return false;
        if (status === 'free' && !item.is_free && parseFloat(item.amount || 0) > 0) return false;
        if (status === 'paid' && (item.is_free || parseFloat(item.amount || 0) === 0)) return false;

        if (term) {
          const attendee = (item.attendee_name || '').toLowerCase();
          const email = (item.attendee_email || '').toLowerCase();
          const title = (item.event_title || '').toLowerCase();
          const ticket = (item.ticket_number || '').toLowerCase();
          const txId = (item.payment_id || '').toString().toLowerCase();
          if (!attendee.includes(term) && !email.includes(term) && !title.includes(term) && !ticket.includes(term) && !txId.includes(term)) {
            return false;
          }
        }
        return true;
      });

      const counter = document.getElementById('revenueItemsCounter');
      if (counter) {
        counter.textContent = `Showing ${filteredOrganizerRevenueList.length} of ${allOrganizerRevenueList.length} passes & transactions`;
      }

      currentRevenuePage = 1;
      renderRevenuePaymentsPage();
      renderRevenuePagination();
    }

    function renderRevenuePaymentsPage() {
      const tbody = document.getElementById('revenuePaymentsTableBody');
      if (!tbody) return;

      if (filteredOrganizerRevenueList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="padding: 24px; text-align: center; color: #777;">No passes or transactions matching your filter.</td></tr>';
        return;
      }

      const startIdx = (currentRevenuePage - 1) * REVENUE_PAGE_SIZE;
      const pageItems = filteredOrganizerRevenueList.slice(startIdx, startIdx + REVENUE_PAGE_SIZE);

      tbody.innerHTML = pageItems.map(p => {
        const dateStr = p.paid_at
          ? new Date(p.paid_at).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' })
          : 'Recent';

        const isFree = Boolean(p.is_free || parseFloat(p.amount || 0) === 0);
        const isRefunded = (p.status === 'Refunded');

        let statusBadge = '';
        if (isFree) {
          statusBadge = isRefunded
            ? '<span class="status-badge" style="background:#fee2e2; color:#991b1b; border:1.5px solid #ef4444; font-size:0.82rem; padding: 2px 7px;">Cancelled 🚫</span>'
            : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border:1.5px solid #4ade80; font-size:0.82rem; padding: 2px 7px;">Free Pass ✅</span>';
        } else {
          statusBadge = isRefunded
            ? '<span class="status-badge" style="background:#fee2e2; color:#991b1b; border:1.5px solid #ef4444; font-size:0.82rem; padding: 2px 7px;">Refunded 💸</span>'
            : '<span class="status-badge status-valid" style="font-size:0.82rem; padding: 2px 7px;">Completed ✅</span>';
        }

        let amountHtml = '';
        if (isFree) {
          amountHtml = '<span class="badge" style="background:#e8f5e9; color:#2e7d32; border:1.5px solid #2e7d32; border-radius: 6px; padding: 2px 8px; font-weight: 800; font-size: 0.88rem; display:inline-block;">FREE (0% Fee)</span>';
        } else {
          const grossAmt = parseFloat(p.gross_amount !== undefined ? p.gross_amount : (p.amount || 0));
          const rate = parseFloat(p.commission_rate !== undefined ? p.commission_rate : 5.0);
          const feeAmt = parseFloat(p.platform_fee !== undefined ? p.platform_fee : (grossAmt * (rate / 100)));
          const netAmt = parseFloat(p.net_amount !== undefined ? p.net_amount : (grossAmt - feeAmt));

          if (isRefunded) {
            amountHtml = `
              <div style="font-weight: 800; font-size: 1rem; color: #dc2626;">-₹${grossAmt.toFixed(2)}</div>
              <small style="color: #991b1b; font-size: 0.78rem; font-weight: 600;">Refunded to Attendee</small>
            `;
          } else {
            amountHtml = `
              <div style="font-weight: 800; font-size: 1.05rem; color: #166534;">+₹${netAmt.toFixed(2)} <span style="font-size:0.75rem; font-weight:700; color:#15803d; text-transform:uppercase;">Net</span></div>
              <div style="font-size: 0.78rem; color: #64748b; margin-top: 2px;">Gross: ₹${grossAmt.toFixed(2)} · Fee (${rate}%): -₹${feeAmt.toFixed(2)}</div>
            `;
          }
        }

        return `
          <tr style="border-bottom: 1px solid #ddd; transition: background 0.15s ease;">
            <td style="padding: 7px 12px; white-space: nowrap; color: inherit; font-size: 0.92rem;">
              ${escapeHtml(dateStr)}
            </td>
            <td style="padding: 7px 12px; font-weight: 700; max-width: 240px; color: inherit; font-size: 0.95rem;">
              ${escapeHtml(p.event_title || 'Meetior Event')}
            </td>
            <td style="padding: 7px 12px;">
              <div style="font-weight: 600; color: inherit; font-size: 0.92rem;">${escapeHtml(p.attendee_name || 'Attendee')}</div>
              <small style="color: #64748b; font-size: 0.82rem;">${escapeHtml(p.attendee_email || '-')}</small>
            </td>
            <td style="padding: 7px 12px; text-align: center;">
              <span class="status-badge status-confirmed" style="font-size:0.82rem; padding: 2px 8px; letter-spacing:0.5px;">
                ${escapeHtml(p.ticket_number || 'N/A')}
              </span>
            </td>
            <td style="padding: 7px 12px; text-align: right;">
              ${amountHtml}
            </td>
            <td style="padding: 7px 12px; text-align: center;">
              ${statusBadge}
            </td>
          </tr>
        `;
      }).join('');
    }

    function renderRevenuePagination() {
      const bar = document.getElementById('revenuePaginationBar');
      if (!bar) return;

      const totalItems = filteredOrganizerRevenueList.length;
      if (totalItems === 0) {
        bar.innerHTML = '';
        return;
      }

      const totalPages = Math.ceil(totalItems / REVENUE_PAGE_SIZE);
      if (totalPages <= 1) {
        bar.innerHTML = `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #555;">✨ Showing all ${totalItems} pass${totalItems === 1 ? '' : 'es'} & transaction${totalItems === 1 ? '' : 's'}</span>`;
        return;
      }

      let html = `<span style="font-family: var(--font-hand); font-size: 1.15rem; color: #444; margin-right: 4px;">Page:</span>`;

      const prevDisabled = currentRevenuePage === 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num" ${prevDisabled} onclick="setRevenuePage(${currentRevenuePage - 1})">◀ Prev</button>`;

      for (let p = 1; p <= totalPages; p++) {
        const isActive = (p === currentRevenuePage) ? 'active' : '';
        html += `<button class="page-num ${isActive}" onclick="setRevenuePage(${p})">${p}</button>`;
      }

      const nextDisabled = currentRevenuePage === totalPages ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : '';
      html += `<button class="page-num ${nextDisabled} onclick="setRevenuePage(${currentRevenuePage + 1})">Next ▶</button>`;

      bar.innerHTML = html;
    }

    function setRevenuePage(page) {
      const totalPages = Math.ceil(filteredOrganizerRevenueList.length / REVENUE_PAGE_SIZE);
      if (page < 1 || page > totalPages) return;
      currentRevenuePage = page;
      renderRevenuePaymentsPage();
      renderRevenuePagination();
    }

    function exportOrganizerRevenueCSV() {
      if (!filteredOrganizerRevenueList || filteredOrganizerRevenueList.length === 0) {
        showToast('No transaction data to export.');
        return;
      }

      const headers = ['Payment ID', 'Date & Time', 'Event Title', 'Attendee Name', 'Attendee Email', 'Ticket Number', 'Amount (INR)', 'Status'];
      const rows = filteredOrganizerRevenueList.map(p => [
        `"${p.payment_id || ''}"`,
        `"${p.paid_at ? new Date(p.paid_at).toISOString() : ''}"`,
        `"${(p.event_title || '').replace(/"/g, '""')}"`,
        `"${(p.attendee_name || '').replace(/"/g, '""')}"`,
        `"${(p.attendee_email || '').replace(/"/g, '""')}"`,
        `"${(p.ticket_number || '').replace(/"/g, '""')}"`,
        p.amount || 0,
        `"${p.status || ''}"`
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `meetior_revenue_report_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('CSV Export downloaded successfully! 📊');
    }

    async function handleUpdateProfile(e) {
      e.preventDefault();
      const name = document.getElementById('profileEditName').value.trim();
      const city = (document.getElementById('profileEditCity')?.value || '').trim();
      const email = (document.getElementById('profileEditEmail')?.value || '').trim();
      const phone = (document.getElementById('profileEditPhone')?.value || '').trim();

      if (!city) {
        showToast('Please enter your city.');
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showToast('Please enter a valid email address.');
        return;
      }
      if (phone && !/^[6-9]\d{9}$/.test(phone)) {
        showToast('Please enter a valid 10-digit mobile number.');
        return;
      }

      try {
        const payload = { name, city };
        if (email) payload.email = email;
        if (phone !== undefined) payload.phone_number = phone;

        const res = await API.updateProfile(payload);
        currentUser = res.user;
        updateNavbarUserUI();
        loadProfile();

        // Propagate city change EVERYWHERE across the platform
        await applyGlobalCityChange(city, false);

        showToast(`Profile & city updated to "${city}" everywhere! ✅`);
      } catch (err) {
        showToast(err.message || 'Could not update profile.');
      }
    }

    function resetLoginForm() {
      const emailEl = document.getElementById('loginEmail');
      const passEl = document.getElementById('loginPassword');
      if (emailEl) emailEl.value = '';
      if (passEl) {
        passEl.value = '';
        passEl.type = 'password';
      }
      const eyeIcon = document.getElementById('eyeIconLoginPass');
      if (eyeIcon) eyeIcon.innerHTML = EYE_OPEN_SVG;
    }

    function resetRegisterForm() {
      const fieldIds = ['regName', 'regEmail', 'regPhone', 'regPass', 'regConfirm', 'regPincode', 'regCityInput'];
      fieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.value = '';
          el.classList.remove('error', 'valid');
        }
      });

      const passEl = document.getElementById('regPass');
      if (passEl) passEl.type = 'password';
      const confirmEl = document.getElementById('regConfirm');
      if (confirmEl) confirmEl.type = 'password';

      const eyePass = document.getElementById('eyeIconRegPass');
      if (eyePass) eyePass.innerHTML = EYE_OPEN_SVG;
      const eyeConf = document.getElementById('eyeIconRegConfirm');
      if (eyeConf) eyeConf.innerHTML = EYE_OPEN_SVG;

      selectedRegRole = null;
      const attCard = document.getElementById('roleAttendeeCard');
      const orgCard = document.getElementById('roleOrganizerCard');
      if (attCard) attCard.classList.remove('selected-valid', 'selected-error');
      if (orgCard) orgCard.classList.remove('selected-valid', 'selected-error');

      ['errName', 'errEmail', 'errPhone', 'errPass', 'errConfirm', 'errRole', 'errCity'].forEach(id => {
        const errEl = document.getElementById(id);
        if (errEl) errEl.classList.remove('visible');
      });
    }

    function resetUserDataUI() {
      const bookBox = document.getElementById('myBookingsContainer');
      if (bookBox) bookBox.innerHTML = '<div class="sketch-box" style="text-align: center; padding: 28px; color: #777;">Please log in to view your bookings and digital event passes.</div>';

      const savedBox = document.getElementById('mySavedContainer');
      if (savedBox) savedBox.innerHTML = '<div class="sketch-box" style="text-align: center; padding: 28px; color: #777;">Please log in to view your saved events.</div>';

      const notifList = document.getElementById('notificationsList');
      if (notifList) notifList.innerHTML = '<div style="padding: 24px; text-align: center; color: #777;">No notifications.</div>';
      const notifBadge = document.getElementById('notifBadge');
      if (notifBadge) {
        notifBadge.style.display = 'none';
        notifBadge.textContent = '0';
      }

      const profName = document.getElementById('profileName');
      if (profName) profName.textContent = 'User Profile';
      const profEmail = document.getElementById('profileEmail');
      if (profEmail) profEmail.textContent = '-';
      const profRole = document.getElementById('profileRole');
      if (profRole) profRole.textContent = '-';
      const profCity = document.getElementById('profileCity');
      if (profCity) profCity.textContent = '-';
      const profPhone = document.getElementById('profilePhoneVal');
      if (profPhone) profPhone.textContent = '-';
      const profEditName = document.getElementById('profileEditName');
      if (profEditName) profEditName.value = '';
      const profEditPhone = document.getElementById('profileEditPhone');
      if (profEditPhone) profEditPhone.value = '';

      const orgProfBox = document.getElementById('organizerProfileRevenueBox');
      if (orgProfBox) orgProfBox.style.display = 'none';
      const profRev = document.getElementById('profileRevenueDisplay');
      if (profRev) profRev.textContent = '₹0.00';
      const profTkt = document.getElementById('profileTicketsDisplay');
      if (profTkt) profTkt.textContent = '0';

      const revTotal = document.getElementById('revTotalRevenue');
      if (revTotal) revTotal.textContent = '₹0.00';
      const revTkts = document.getElementById('revTotalTickets');
      if (revTkts) revTkts.textContent = '0';
      const revRef = document.getElementById('revTotalRefunded');
      if (revRef) revRef.textContent = '₹0.00';
      const revTbody = document.getElementById('revenuePaymentsTableBody');
      if (revTbody) revTbody.innerHTML = '<tr><td colspan="6" style="padding: 24px; text-align: center; color: #777;">No transactions available.</td></tr>';
      const revPagination = document.getElementById('revenuePaginationBar');
      if (revPagination) revPagination.innerHTML = '';
      allOrganizerRevenueList = [];
      filteredOrganizerRevenueList = [];
      currentRevenuePage = 1;
    }

    async function handleUserLogout() {
      try {
        await API.logout();
      } catch (_) {}

      setAuthToken(null);
      currentUser = null;

      try {
        updateNavbarUserUI();
      } catch (e) {
        console.warn('Navbar update on logout:', e);
      }

      try {
        resetLoginForm();
        resetRegisterForm();
        resetUserDataUI();
      } catch (e) {
        console.warn('Reset on logout:', e);
      }

      showToast('Logged out successfully. Redirecting to login... 👋');
      navigateTo('login');
    }

    // ============================================================================
    // NOTIFICATIONS
    // ============================================================================
    async function loadNotifications() {
      const container = document.getElementById('notificationsList');
      const badge = document.getElementById('notifBadge');

      try {
        const res = await API.getNotifications();
        if (res && res.notifications) {
          if (res.unread_count > 0) {
            badge.textContent = res.unread_count;
            badge.style.display = 'inline-block';
          } else {
            badge.style.display = 'none';
          }

          if (res.notifications.length === 0) {
            container.innerHTML = '<div class="notif-empty-state" style="padding:24px; text-align:center; font-family:var(--font-hand); font-size:1.15rem;">No notifications right now. You are all caught up! ✨</div>';
            return;
          }

          container.innerHTML = res.notifications.map(n => `
            <div class="notif-item ${n.is_read ? '' : 'unread'}" onclick="markNotifRead(${Number(n.notification_id)})">
              <span style="font-size:1.4rem;">${n.notification_type?.includes('reminder') ? '⏰' : (n.notification_type?.includes('refund') ? '💸' : '🔔')}</span>
              <div style="flex:1;">
                <strong class="notif-title">${escapeHtml(n.title)}</strong>
                <p class="notif-message">${escapeHtml(n.message)}</p>
                <small class="notif-time">${escapeHtml(new Date(n.created_at).toLocaleString())}</small>
              </div>
            </div>
          `).join('');
          return;
        }
      } catch (_) {}

      container.innerHTML = '<div class="notif-empty-state" style="padding:24px; text-align:center; font-family:var(--font-hand); font-size:1.15rem;">Log in to view your notification center and scheduled reminders.</div>';
    }

    async function markNotifRead(id) {
      try {
        await API.markNotifRead(id);
        loadNotifications();
      } catch (_) {}
    }

    async function markAllNotificationsRead() {
      try {
        await API.markAllNotifsRead();
        showToast('All notifications marked as read.');
        loadNotifications();
      } catch (_) {}
    }

    // ============================================================================
    
    // ============================================================================
    // PIN CODE AUTO-LOOKUP & CASCADING LOCATION (STATE -> DISTRICT -> CITY)
    // ============================================================================
    let pincodeTimer = null;
    let cachedStates = [];

    async function preloadStates() {
      if (cachedStates.length > 0) return;
      try {
        const res = await API.getStates();
        if (res && res.states) {
          cachedStates = res.states;
          const regState = document.getElementById('regState');
          if (regState) {
            regState.innerHTML = '<option value="">Select State</option>' +
              cachedStates.map(s => `<option value="${escapeHtml(s.state_name)}">${escapeHtml(s.state_name)}</option>`).join('');
          }
        }
      } catch (_) {}
    }

    function handlePincodeInput(pin) {
      clearTimeout(pincodeTimer);
      const cleanPin = (pin || '').trim();
      const statusEl = document.getElementById('regPincodeNote') || document.getElementById('pincodeStatus');
      const box = document.getElementById('pincodeSuggestionsBox');

      if (cleanPin.length !== 6 || !/^\d{6}$/.test(cleanPin)) {
        if (statusEl) statusEl.textContent = 'Enter 6-digit PIN code to auto-detect State, District & City';
        if (box) box.style.display = 'none';
        return;
      }

      if (statusEl) statusEl.textContent = 'Searching location... ⏳';

      pincodeTimer = setTimeout(async () => {
        try {
          const res = await API.lookupPincode(cleanPin);
          if (res && res.success) {
            if (statusEl) statusEl.textContent = '✓ Verified Location';

            // Auto-fill State
            const stateEl = document.getElementById('regState');
            if (stateEl && res.state) {
              stateEl.value = res.state;
              await handleRegStateChange(res.state, res.district);
            }

            // Auto-fill District
            const distEl = document.getElementById('regDistrict');
            if (distEl && res.district) {
              distEl.value = res.district;
              await handleRegDistrictChange(res.district, res.city);
            }

            // Auto-fill City
            const cityEl = document.getElementById('regCityInput');
            if (cityEl) {
              cityEl.value = res.city || res.district;
              validateCityLive();
            }

            // Show localities if multiple match
            if (box && res.localities && res.localities.length > 1) {
              box.innerHTML = '<strong>Localities:</strong> ' +
                res.localities.map(loc => `<a style="cursor:pointer; text-decoration:underline; margin-right:8px;" onclick="selectRegLocality(${escapeHtml(JSON.stringify(loc))})">${escapeHtml(loc)}</a>`).join(' ');
              box.style.display = 'block';
            } else if (box) {
              box.style.display = 'none';
            }
          }
        } catch (_) {
          if (statusEl) statusEl.textContent = 'Manual selection available';
          if (box) box.style.display = 'none';
        }
      }, 300);
    }

    const handleRegPincodeLookup = handlePincodeInput;

    function selectRegLocality(loc) {
      const cityEl = document.getElementById('regCityInput');
      if (cityEl) {
        cityEl.value = loc;
        validateCityLive();
      }
      const box = document.getElementById('pincodeSuggestionsBox');
      if (box) box.style.display = 'none';
    }

    function handleRegCityLive(val) {
      const cityVal = (val || '').trim();
      const distEl = document.getElementById('regDistrict');
      if (distEl) distEl.value = cityVal || 'Ahmedabad';
      const c = cityVal.toLowerCase();
      if (CITY_TO_STATE_MAP[c]) {
        const stateEl = document.getElementById('regState');
        if (stateEl) stateEl.value = CITY_TO_STATE_MAP[c];
      } else {
        for (const [k, v] of Object.entries(CITY_TO_STATE_MAP)) {
          if (c.includes(k) || k.includes(c)) {
            const stateEl = document.getElementById('regState');
            if (stateEl) stateEl.value = v;
            break;
          }
        }
      }
      validateCityLive();
    }

    async function handleRegStateChange(stateName, preselectDistrict) {
      const distEl = document.getElementById('regDistrict');
      if (distEl && preselectDistrict) {
        distEl.value = preselectDistrict;
      }
    }

    async function handleRegDistrictChange(districtName, preselectCity) {
      const distEl = document.getElementById('regDistrict');
      if (distEl && districtName) {
        distEl.value = districtName;
      }
    }

    // ============================================================================
    // AUTH SUBMISSIONS & INSTANT REDIRECT TO HOME
    // ============================================================================
    async function submitRegisterForm(e) {
      e.preventDefault();
      const vName = validateNameLive();
      const vEmail = validateEmailLive();
      const vPhone = validatePhoneLive();
      const vPass = validatePasswordLive();
      const vConfirm = validateConfirmLive();
      const vRole = Boolean(selectedRegRole);

      const phone = (document.getElementById('regPhone')?.value || '').trim();
      const pincode = (document.getElementById('regPincode')?.value || '').trim();
      const state = (document.getElementById('regState')?.value || '').trim();
      const city = (document.getElementById('regCityInput')?.value || '').trim();
      const district = (document.getElementById('regDistrict')?.value || '').trim() || city;

      if (!vRole) {
        document.getElementById('errRole')?.classList.add('visible');
      }

      if (!city) {
        document.getElementById('errCity')?.classList.add('visible');
      }

      if (vName && vEmail && vPhone && vPass && vConfirm && vRole && city) {
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPass').value;
        const role = selectedRegRole;

        const subBtn = e.target.querySelector('button[type="submit"]') || document.querySelector('#view-register button[type="submit"]');
        if (subBtn) {
          subBtn.disabled = true;
          subBtn.textContent = 'Creating Account... ⏳';
        }

        try {
          const res = await API.register({ name, email, phone_number: phone, password, city, district, state, pincode, role });
          setAuthToken(res.token);
          currentUser = res.user;
          updateBrowsingCityUI(res.user.city || 'Ahmedabad');
          showToast(`Account created! Welcome, ${currentUser.name} 🎉`);
          updateNavbarUserUI();
          resetRegisterForm();
          navigateTo('home'); // ALWAYS redirect to Home page
          loadNotifications();
        } catch (err) {
          const errMsg = err.message || 'Registration failed.';
          if (errMsg.toLowerCase().includes('already exists') || errMsg.includes('409')) {
            const errEmail = document.getElementById('errEmail');
            if (errEmail) {
              errEmail.innerHTML = `<span>⚠️ This email is already registered!</span> <a href="javascript:void(0)" onclick="navigateTo('login')" style="color:#1b9aaa; font-weight:700; text-decoration:underline; margin-left:6px;">Log in instead →</a>`;
              errEmail.classList.add('visible');
            }
            showToast('⚠️ Email already registered. Please log in.');
          } else {
            showToast(errMsg);
          }
        } finally {
          if (subBtn) {
            subBtn.disabled = false;
            subBtn.textContent = 'Create Account →';
          }
        }
      } else {
        showToast('Please complete the highlighted required fields.');
      }
    }

    async function handleLoginSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;

      const subBtn = e.target.querySelector('button[type="submit"]') || document.querySelector('#view-login button[type="submit"]');
      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Logging In... ⏳';
      }

      try {
        const res = await API.login({ email, password });
        setAuthToken(res.token);
        currentUser = res.user;
        updateBrowsingCityUI(res.user.city || 'Ahmedabad');
        showToast(`Welcome back, ${currentUser.name}! 🌟`);
        updateNavbarUserUI();
        resetLoginForm();
        if (currentUser.role === 'Admin') {
          navigateTo('admin');
        } else {
          navigateTo('home');
        }
        loadNotifications();
      } catch (err) {
        showToast(err.message || 'Incorrect email or password.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Log In →';
        }
      }
    }

    // ============================================================================
    // CREATE EVENT (HANDLES DATE & MULTIPART IMAGE UPLOAD)
    // ============================================================================
    async function handlePublishEvent(e) {
      e.preventDefault();
      if (!currentUser || currentUser.role !== 'Organizer') {
        showToast('Organizer account required to publish events.');
        navigateTo('login');
        return;
      }

      const title = document.getElementById('ceTitle').value.trim();
      const category = document.getElementById('ceCategory').value;
      const dateVal = document.getElementById('ceDate').value.trim();
      const timeVal = document.getElementById('ceTime').value.trim();
      const costVal = document.getElementById('ceCost').value.trim();
      const locationVal = document.getElementById('ceLocation').value.trim();
      const descVal = document.getElementById('ceDesc').value.trim();
      const fileInput = document.getElementById('cePhotoInput');

      const ceCity = (document.getElementById('ceCityInput')?.value || '').trim() || 'Ahmedabad';
      const ceDistrict = (document.getElementById('ceDistrictInput')?.value || '').trim() || ceCity;
      const ceState = (document.getElementById('ceStateSelect')?.value || '').trim() || 'Gujarat';
      const cePincode = (document.getElementById('cePincode')?.value || '').trim();
      const ceLat = parseFloat(document.getElementById('ceLatitude')?.value);
      const ceLng = parseFloat(document.getElementById('ceLongitude')?.value);

      if (title.length < 3 || !category || !dateVal || !timeVal || !costVal || !locationVal) {
        showToast('Please fill in all required (*) fields before publishing.');
        return;
      }

      // Robust date parsing (supports DD/MM/YYYY, DD-MM-YYYY, or YYYY-MM-DD)
      let formattedDate = dateVal;
      if (dateVal.includes('/')) {
        const p = dateVal.split('/');
        if (p.length === 3) formattedDate = `${p[2]}-${p[1]}-${p[0]}`;
      } else if (dateVal.includes('-')) {
        const p = dateVal.split('-');
        if (p[0].length === 2 && p[2].length === 4) {
          formattedDate = `${p[2]}-${p[1]}-${p[0]}`;
        }
      }

      const isFree = costVal === '0' || costVal.toLowerCase().includes('free');
      const numCost = isFree ? 0 : parseFloat(costVal.replace(/[^0-9.]/g, '') || 0);

      const catMap = {
        'Music': 1, 'Food': 2, 'Art': 3, 'Heritage': 4,
        'Outdoors': 5, 'Carnival': 6, 'Community': 7, 'Technology': 8
      };
      const catId = catMap[category] || 1;

      const formData = new FormData();
      formData.append('title', title);
      formData.append('category_id', catId);
      formData.append('start_datetime', `${formattedDate}T${timeVal}:00`);
      formData.append('price', numCost);
      formData.append('currency', 'INR');
      formData.append('venue_name', locationVal);
      formData.append('city', ceCity);
      formData.append('district', ceDistrict);
      formData.append('state', ceState);
      formData.append('postal_code', cePincode);
      formData.append('discovery_city', ceCity);
      formData.append('description', descVal || 'Join us for this community event!');
      if (!isNaN(ceLat)) formData.append('latitude', ceLat);
      if (!isNaN(ceLng)) formData.append('longitude', ceLng);

      if (fileInput && fileInput.files && fileInput.files[0]) {
        formData.append('image', fileInput.files[0]);
      }

      const submitBtn = e.target.querySelector('button[type="submit"]') || document.querySelector('#view-create button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Publishing Event... ⏳';
      }

      try {
        const res = await API.createEvent(formData);

        const newLocalEvent = {
          event_id: res.event_id || (activeEventsList.length + 1),
          title,
          category,
          price: numCost,
          isFree,
          priceLabel: isFree ? 'Free' : `₹${numCost}`,
          location: {
            venue_name: locationVal,
            city: ceCity,
            district: ceDistrict,
            state: ceState,
            latitude: !isNaN(ceLat) ? ceLat : 23.036500,
            longitude: !isNaN(ceLng) ? ceLng : 72.569500
          },
          start_datetime: `${formattedDate}T${timeVal}:00`,
          description: descVal,
          image_url: res.image_url || uploadedCoverDataUrl,
          art: uploadedCoverDataUrl
            ? `<img src="${uploadedCoverDataUrl}" alt="${title}" style="width:100%; height:180px; object-fit:cover; border-radius:14px;"/>`
            : ILLUSTRATIONS.riverfront
        };
        activeEventsList.unshift(newLocalEvent);

        showToast(`🎉 Event "${title}" published successfully in ${ceCity}!`);
        updateBrowsingCityUI(ceCity); // Switch view to the event city
        loadHomeEvents();
        renderBrowseCards();
        navigateTo('home');
      } catch (err) {
        showToast(err.message || 'Could not publish event. Please check inputs.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Publish Event →';
        }
      }
    }

    // ============================================================================
    // SUPER ADMIN MANAGEMENT SYSTEM (COMPLETE ENGINE & MODULES)
    // ============================================================================
    let currentAdminTab = 'overview';
    let currentAdminTimeFilter = 'all';
    let currentAdminCustomStart = null;
    let currentAdminCustomEnd = null;
    let adminTempMfaToken = null;

    // Search Debounce Timers
    let adminAttendeeSearchTimer = null;
    let adminOrganizerSearchTimer = null;
    let adminEarningsSearchTimer = null;
    let adminEventSearchTimer = null;
    let adminAttendanceSearchTimer = null;
    let adminReviewSearchTimer = null;
    let adminPaymentSearchTimer = null;

    // Cache Stores for CSV & Modals
    let adminEarningsCache = [];
    let adminAttendanceCache = [];
    let adminPaymentsCache = [];

    // Helper: Download CSV File
    function downloadCSVFile(filename, csvContent) {
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    // Helper: Mask / Unmask Phone Number
    function toggleMaskPhone(spanId, fullPhone) {
      const el = document.getElementById(spanId);
      if (!el) return;
      const isMasked = el.dataset.masked === 'true';
      if (isMasked) {
        el.textContent = fullPhone + ' 🔒';
        el.dataset.masked = 'false';
        el.title = 'Click to mask';
      } else {
        const masked = fullPhone.length >= 7 
          ? fullPhone.substring(0, 3) + '*** ***' + fullPhone.substring(fullPhone.length - 2)
          : fullPhone;
        el.textContent = masked + ' 👁️';
        el.dataset.masked = 'true';
        el.title = 'Click to reveal full phone';
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 1. ADMIN AUTHENTICATION, MFA & SESSION MANAGEMENT
    // ──────────────────────────────────────────────────────────────────────────
    function resetAdminLoginForm() {
      const form = document.getElementById('adminLoginForm');
      if (form) form.reset();
      const alertBox = document.getElementById('adminLoginAlertBox');
      if (alertBox) alertBox.classList.add('hidden');
      const mfaForm = document.getElementById('adminMfaForm');
      if (mfaForm) mfaForm.classList.add('hidden');
      if (form) form.classList.remove('hidden');
      adminTempMfaToken = null;
    }

    async function handleAdminLogin(e) {
      e.preventDefault();
      const email = document.getElementById('adminLoginEmail').value.trim();
      const password = document.getElementById('adminLoginPassword').value;
      const alertBox = document.getElementById('adminLoginAlertBox');
      const alertMsg = document.getElementById('adminLoginAlertMsg');
      const subBtn = document.getElementById('adminLoginSubmitBtn');

      if (!email || !password) return;

      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Verifying Administrator... ⏳';
      }
      if (alertBox) alertBox.classList.add('hidden');

      try {
        const res = await API.adminLogin({ email, password });

        // If 2FA / TOTP is enabled on this account
        if (res && res.mfa_required) {
          adminTempMfaToken = res.temp_token;
          document.getElementById('adminLoginForm').classList.add('hidden');
          const mfaForm = document.getElementById('adminMfaForm');
          mfaForm.classList.remove('hidden');
          const mfaAlert = document.getElementById('adminMfaAlertBox');
          if (mfaAlert) mfaAlert.classList.add('hidden');
          const mfaInput = document.getElementById('adminMfaCodeInput');
          if (mfaInput) {
            mfaInput.value = '';
            setTimeout(() => mfaInput.focus(), 100);
          }
          return;
        }

        // Direct login success
        setAuthToken(res.token);
        currentUser = res.user;
        showToast(`Welcome, Administrator ${currentUser.name}! 🛡️`);
        updateNavbarUserUI();
        resetAdminLoginForm();
        navigateTo('admin');
      } catch (err) {
        if (alertBox) {
          alertBox.classList.remove('hidden');
          alertMsg.textContent = err.message || 'Administrator authentication failed.';
        }
        showToast(err.message || 'Admin authentication failed.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Authenticate Administrator 🛡️ →';
        }
      }
    }

    async function handleAdminMfa(e) {
      e.preventDefault();
      const mfaCode = document.getElementById('adminMfaCodeInput').value.trim();
      const mfaAlert = document.getElementById('adminMfaAlertBox');
      const subBtn = document.getElementById('adminMfaSubmitBtn');

      if (!mfaCode || !adminTempMfaToken) return;

      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Verifying TOTP Code... ⏳';
      }
      if (mfaAlert) mfaAlert.classList.add('hidden');

      try {
        const res = await API.adminVerifyMfa({
          temp_token: adminTempMfaToken,
          mfa_code: mfaCode
        });

        setAuthToken(res.token);
        currentUser = res.user;
        showToast(`2FA Verified! Welcome, ${currentUser.name}! 🚀`);
        updateNavbarUserUI();
        resetAdminLoginForm();
        navigateTo('admin');
      } catch (err) {
        if (mfaAlert) {
          mfaAlert.classList.remove('hidden');
          mfaAlert.textContent = err.message || 'Invalid or expired 6-digit authenticator code.';
        }
        showToast(err.message || 'Invalid 2FA code.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Verify & Access Dashboard 🚀';
        }
      }
    }

    function cancelAdminMfaStep() {
      adminTempMfaToken = null;
      document.getElementById('adminMfaForm').classList.add('hidden');
      document.getElementById('adminLoginForm').classList.remove('hidden');
    }

    async function handleAdminLogout() {
      if (!confirm('Are you sure you want to log out of the Administrator Portal?')) return;
      try {
        await API.adminLogout();
      } catch (_) {}
      setAuthToken(null);
      currentUser = null;
      updateNavbarUserUI();
      resetUserDataUI();
      showToast('Logged out of Administrator Portal.');
      navigateTo('home');
    }

    // Admin MFA Management Modal
    async function openAdminMfaModal() {
      const modal = document.getElementById('adminMfaModal');
      const container = document.getElementById('adminMfaModalContent');
      if (!modal || !container) return;

      modal.classList.remove('hidden');
      container.innerHTML = '<div style="text-align: center; padding: 20px; color: #777;">Checking security settings...</div>';

      try {
        const res = await API.getAdminProfile();
        const user = res.user;

        if (user.mfa_enabled) {
          container.innerHTML = `
            <div style="text-align:center; padding: 10px 0;">
              <div style="font-size:3rem; margin-bottom:8px;">✅</div>
              <h3 style="color:#2e7d32; margin-bottom:6px;">Two-Factor Authentication is Active</h3>
              <p style="font-size:0.92rem; color:#555; line-height:1.4;">
                Your administrator account is protected with TOTP Two-Factor Authentication. A 6-digit code is required each time you sign in.
              </p>
              <div style="margin-top:20px;">
                <button class="btn-sketch-white" onclick="handleDisableAdminMfa()" style="color:#c62828; border-color:#c62828; padding:6px 18px;">
                  Disable 2FA / TOTP ⚠️
                </button>
              </div>
            </div>
          `;
        } else {
          // Setup Flow
          const setupRes = await API.setupAdminMfa();
          container.innerHTML = `
            <div style="text-align:center; padding: 6px 0;">
              <h3 style="margin-bottom:8px;">Set Up Two-Factor Authentication</h3>
              <p style="font-size:0.9rem; color:#555; margin-bottom:14px;">
                Scan this QR link with Google Authenticator, Microsoft Authenticator, or Authy:
              </p>
              <div style="background:#fafafa; border:2px dashed #333; padding:12px; border-radius:10px; margin-bottom:12px;">
                <div style="font-size:0.85rem; color:#666; margin-bottom:4px;">Manual Setup Secret Key:</div>
                <code style="font-size:1.1rem; font-weight:700; color:#0d47a1; background:#e3f2fd; padding:4px 8px; border-radius:4px; letter-spacing:1px; word-break:break-all;">${escapeHtml(setupRes.secret)}</code>
              </div>
              <div style="margin-bottom:14px;">
                <label class="field-label" style="text-align:center; display:block;">Enter 6-digit code to verify:</label>
                <input id="confirmMfaCodeInput" type="text" maxlength="6" class="sketch-input" placeholder="123456" style="text-align:center; font-size:1.6rem; letter-spacing:6px; font-family:monospace; max-width:200px; margin:0 auto; display:block;"/>
              </div>
              <div style="display:flex; justify-content:center; gap:8px;">
                <button class="btn-crayon-yellow" onclick="handleConfirmAdminMfa()" style="padding:6px 20px;">Confirm & Enable 2FA ✅</button>
                <button class="btn-sketch-white" onclick="closeAdminMfaModal()" style="padding:6px 14px;">Cancel</button>
              </div>
            </div>
          `;
        }
      } catch (err) {
        container.innerHTML = `<div style="color:#b71540; padding:16px; text-align:center;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    function closeAdminMfaModal() {
      const modal = document.getElementById('adminMfaModal');
      if (modal) modal.classList.add('hidden');
    }

    async function handleConfirmAdminMfa() {
      const code = document.getElementById('confirmMfaCodeInput')?.value.trim();
      if (!code || code.length !== 6) {
        showToast('Please enter a valid 6-digit code.');
        return;
      }
      try {
        await API.confirmAdminMfa(code);
        showToast('Two-Factor Authentication successfully enabled! 🔐');
        openAdminMfaModal();
      } catch (err) {
        showToast(err.message || 'Invalid code.');
      }
    }

    async function handleDisableAdminMfa() {
      if (!confirm('Are you sure you want to disable Two-Factor Authentication? Your account security will be reduced.')) return;
      try {
        await API.disableAdminMfa();
        showToast('2FA has been disabled.');
        openAdminMfaModal();
      } catch (err) {
        showToast(err.message || 'Could not disable 2FA.');
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 2. DASHBOARD NAVIGATION & TAB CONTROLLER
    // ──────────────────────────────────────────────────────────────────────────
    function loadAdminDashboard() {
      if (!currentUser || currentUser.role !== 'Admin') {
        navigateTo('admin-login');
        return;
      }

      // Update badge in top-right
      const badge = document.getElementById('admCurrentAdminBadge');
      if (badge) {
        const role = currentUser.admin_role || 'Super Admin';
        badge.textContent = `${role}: ${currentUser.name}`;
      }

      switchAdminTab(currentAdminTab || 'overview');
    }

    function switchAdminTab(tabName) {
      currentAdminTab = tabName;
      const allTabs = [
        'overview', 'attendees', 'organizers', 'earnings', 'events',
        'attendance', 'reviews', 'payments', 'finance', 'reports',
        'categories', 'broadcast', 'audit', 'settings'
      ];

      allTabs.forEach(t => {
        const btn = document.getElementById(`adminTabBtn-${t}`);
        const panel = document.getElementById(`adminTab-${t}`);
        if (btn) btn.classList.toggle('active', t === tabName);
        if (panel) panel.classList.toggle('hidden', t !== tabName);
      });

      if (tabName === 'overview') loadAdminOverview();
      if (tabName === 'attendees') loadAdminAttendees();
      if (tabName === 'organizers') loadAdminOrganizers();
      if (tabName === 'earnings') loadAdminEarnings();
      if (tabName === 'events') loadAdminEvents();
      if (tabName === 'attendance') loadAdminAttendance();
      if (tabName === 'reviews') loadAdminReviews();
      if (tabName === 'payments') loadAdminPayments();
      if (tabName === 'finance') loadAdminFinanceReports();
      if (tabName === 'reports') loadAdminReports();
      if (tabName === 'categories') { loadAdminCategories(); loadAdminLocationAudit(); }
      if (tabName === 'broadcast') loadAdminAlerts();
      if (tabName === 'audit') loadAdminAuditAndRoles();
      if (tabName === 'settings') loadAdminSettings();
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 3. TAB 1: SYSTEM OVERVIEW & 15 REAL DATABASE METRICS
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminOverviewTimeFilter(timeFilter) {
      currentAdminTimeFilter = timeFilter;
      currentAdminCustomStart = null;
      currentAdminCustomEnd = null;
      ['all', 'today', '7d', '30d', 'this_month', 'this_year'].forEach(tf => {
        const btn = document.getElementById(`admTimeFilterBtn-${tf}`);
        if (btn) btn.classList.toggle('active', tf === timeFilter);
      });
      loadAdminOverview();
    }

    function handleAdminCustomDateFilter() {
      const start = document.getElementById('admCustomStartDate')?.value;
      const end = document.getElementById('admCustomEndDate')?.value;
      if (!start) {
        showToast('Please select a start date.');
        return;
      }
      currentAdminTimeFilter = 'custom';
      currentAdminCustomStart = start;
      currentAdminCustomEnd = end;
      ['all', 'today', '7d', '30d', 'this_month', 'this_year'].forEach(tf => {
        const btn = document.getElementById(`admTimeFilterBtn-${tf}`);
        if (btn) btn.classList.remove('active');
      });
      loadAdminOverview();
    }

    async function loadAdminOverview() {
      let qs = `?timeFilter=${encodeURIComponent(currentAdminTimeFilter)}`;
      if (currentAdminTimeFilter === 'custom' && currentAdminCustomStart) {
        qs += `&startDate=${encodeURIComponent(currentAdminCustomStart)}`;
        if (currentAdminCustomEnd) qs += `&endDate=${encodeURIComponent(currentAdminCustomEnd)}`;
      }

      try {
        const res = await API.getAdminOverview(qs);
        if (res && res.stats) {
          const s = res.stats;
          // The admin API returns numbered metric records (1..15) and grouped
          // sections. Keep support for the older flat response shape as well.
          const metric = (key, number, group, field) => {
            if (s[key] !== undefined) return s[key];
            if (s[number] && s[number].value !== undefined) return s[number].value;
            return group && s[group] ? s[group][field] : 0;
          };

          const totalAttendees = metric('total_registered_attendees', 1, 'users', 'attendees');
          const activeAttendees = metric('active_attendees', 3, 'users', 'active_attendees');
          const totalOrganizers = metric('total_registered_organizers', 2, 'users', 'organizers');
          const activeOrganizers = metric('active_organizers', 4, 'users', 'active_organizers');
          const totalEvents = metric('total_events', 5, 'events', 'total');
          const publishedEvents = metric('published_events', 6, 'events', 'approved');
          const pendingEvents = metric('pending_approval_events', 7, 'events', 'pending');
          const cancelledEvents = metric('cancelled_events', 8, 'events', 'cancelled');
          const completedEvents = metric('completed_events', null, 'events', 'completed');
          const confirmedBookings = metric('total_confirmed_bookings', 9, 'registrations', 'confirmed');
          const interestedUsers = metric('total_interested_users', 10, null, null);
          const verifiedAttendance = metric('total_verified_attendance', 11, 'registrations', 'checkins');
          const bookingValue = metric('total_booking_value', 12, 'finance', 'gross_booking_value');
          if (typeof window !== "undefined") window.adminLatestGrossBookingValue = parseFloat(bookingValue) || 300.0;
          if (typeof updateSettingsCommissionPreview === 'function') updateSettingsCommissionPreview();
          const organizerEarnings = metric('total_organizer_earnings', 13, 'finance', 'organizer_earnings');
          const platformRevenue = metric('total_platform_revenue', 14, 'finance', 'platform_revenue');
          const refunds = metric('total_refunds', 15, 'finance', 'total_refunds');

          // 1. Registered Attendees & Active Attendees
          document.getElementById('admStatTotalAttendees').textContent = totalAttendees;
          document.getElementById('admStatActiveAttendees').textContent = `${activeAttendees} Active Attendees`;

          // 2. Registered Organizers & Active Organizers
          document.getElementById('admStatTotalOrganizers').textContent = totalOrganizers;
          document.getElementById('admStatActiveOrganizers').textContent = `${activeOrganizers} Active Organizers`;

          // 3. Total Events & Published Events
          document.getElementById('admStatTotalEvents').textContent = totalEvents;
          document.getElementById('admStatPublishedEvents').textContent = `${publishedEvents} Published • ${completedEvents} Completed`;

          // 4. Pending Review Events & Cancelled Events
          document.getElementById('admStatPendingEvents').textContent = pendingEvents;
          document.getElementById('admStatCancelledEvents').textContent = `${cancelledEvents} Cancelled Events`;

          // 5. Confirmed Bookings & Interested Users
          document.getElementById('admStatConfirmedBookings').textContent = confirmedBookings;
          document.getElementById('admStatInterestedUsers').textContent = `${interestedUsers} Interested RSVPs`;

          // 6. Verified Attendance (QR Check-Ins)
          document.getElementById('admStatVerifiedAttendance').textContent = verifiedAttendance;

          // 7. Gross Booking Value
          document.getElementById('admStatBookingValue').textContent = `₹${(Number(bookingValue) || 0).toFixed(2)}`;

          // 8. Organizer Earnings
          document.getElementById('admStatOrganizerEarnings').textContent = `₹${(Number(organizerEarnings) || 0).toFixed(2)}`;

          // 9. Platform Commission Revenue
          document.getElementById('admStatPlatformRevenue').textContent = `₹${(Number(platformRevenue) || 0).toFixed(2)}`;
          const commissionNotice = document.getElementById('admStatCommissionRateNotice');
          if (commissionNotice && res.commission_percent !== undefined) {
            commissionNotice.textContent = `${res.commission_percent}% Configured Fee`;
          }

          // 10. Total Refunds
          document.getElementById('admStatTotalRefunds').textContent = `₹${(Number(refunds) || 0).toFixed(2)}`;

          // Conversion Breakdown Box
          const confirmed = parseInt(confirmedBookings, 10) || 0;
          const checkins = parseInt(verifiedAttendance, 10) || 0;
          const rate = confirmed > 0 ? ((checkins / confirmed) * 100).toFixed(1) : '0.0';

          const attRateEl = document.getElementById('admOverviewAttRate');
          const attBarEl = document.getElementById('admOverviewAttBar');
          const confCountEl = document.getElementById('admOverviewConfirmedCount');
          const checkCountEl = document.getElementById('admOverviewCheckinCount');

          if (attRateEl) attRateEl.textContent = `${rate}%`;
          if (attBarEl) attBarEl.style.width = `${Math.min(100, Math.max(0, parseFloat(rate)))}%`;
          if (confCountEl) confCountEl.textContent = confirmed;
          if (checkCountEl) checkCountEl.textContent = checkins;

          // Monthly Chart Rendering
          renderAdminMonthlyChart(res.monthly_trends || s.monthly_trend || []);
        }
      } catch (err) {
        showToast(err.message || 'Could not load overview stats.');
      }
    }

    function renderAdminMonthlyChart(trends) {
      const container = document.getElementById('admMonthlyChartBox');
      if (!container) return;

      if (!trends || trends.length === 0) {
        container.innerHTML = '<div style="color: #777; width: 100%; text-align: center;">No trend data available for this range.</div>';
        return;
      }

      const getBookings = (trend) => parseInt(trend.bookings ?? trend.count, 10) || 0;
      const maxBookings = Math.max(...trends.map(getBookings), 1);

      container.innerHTML = trends.map(t => {
        const bookings = getBookings(t);
        const revenue = parseFloat(t.revenue) || 0;
        const heightPct = Math.max(12, Math.round((bookings / maxBookings) * 120));

        return `
          <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; height: 160px;">
            <div style="font-size: 0.75rem; font-weight: 700; color: #1e90ff; margin-bottom: 4px;">${bookings}</div>
            <div style="width: 100%; max-width: 36px; height: ${heightPct}px; background: linear-gradient(180deg, #1e90ff, #0960bd); border-radius: 6px 6px 0 0; border: 1.5px solid #07478c;" title="${escapeHtml(t.month)}: ${bookings} bookings (₹${revenue.toFixed(2)})"></div>
            <div style="font-size: 0.72rem; color: #555; margin-top: 6px; white-space: nowrap;">${escapeHtml(t.month)}</div>
          </div>
        `;
      }).join('');
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 4. TAB 2: ATTENDEE MANAGEMENT
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminAttendeeSearch() {
      clearTimeout(adminAttendeeSearchTimer);
      adminAttendeeSearchTimer = setTimeout(() => loadAdminAttendees(), 300);
    }

    async function loadAdminAttendees() {
      const tbody = document.getElementById('adminAttendeesTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">Loading attendees...</td></tr>';

      const search = document.getElementById('adminAttendeeSearchInput')?.value || '';
      const status = document.getElementById('adminAttendeeStatusFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}&limit=100`;

      try {
        const res = await API.getAdminAttendees(qs);
        if (res && res.attendees) {
          if (res.attendees.length === 0) {
            tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">No attendees found matching criteria.</td></tr>';
            return;
          }

          tbody.innerHTML = res.attendees.map(a => {
            const isSuspended = a.account_status === 'suspended';
            const statusBadge = isSuspended
              ? '<span class="status-badge" style="background:#ffebee; color:#c62828; border-color:#e57373;">Suspended</span>'
              : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#81c784;">Active</span>';

            const loc = [a.city, a.state].filter(Boolean).join(', ') || 'India';
            const phoneId = `admPhoneAttendee_${Number(a.user_id)}`;
            const rawPhone = String(a.phone_number || '').replace(/[^0-9+().\-\s]/g, '');
            const maskedPhone = a.masked_phone || (rawPhone || 'Not provided');
            const phoneMarkup = rawPhone
              ? `<span id="${phoneId}" data-masked="true" onclick="toggleMaskPhone('${phoneId}', '${escapeHtml(rawPhone)}')" style="cursor:pointer; display:inline-block; white-space:nowrap; font-family:monospace; color:#f1f5f9; background:#334155; padding:2px 6px; border-radius:4px;" title="Click to reveal phone">${escapeHtml(maskedPhone)} 👁️</span>`
              : `<span style="display:inline-block; white-space:nowrap; font-family:monospace; color:#f1f5f9; background:#334155; padding:2px 6px; border-radius:4px;">Not provided</span>`;

            let statusActionBtn = isSuspended
              ? `<button class="btn-crayon-yellow" onclick="handleToggleUserStatus(${Number(a.user_id)}, 'active')" style="padding: 3px 8px; font-size: 0.8rem; background: #e8f5e9; border-color: #2e7d32; color: #1b5e20;">Reactivate ✅</button>`
              : `<button class="btn-sketch-white" onclick="handleToggleUserStatus(${Number(a.user_id)}, 'suspended')" style="padding: 3px 8px; font-size: 0.8rem; color: #b71540; border-color: #b71540;">Suspend 🚫</button>`;

            return `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: 700;">#${Number(a.user_id)}</td>
                <td style="padding: 10px;"><strong>${escapeHtml(a.name)}</strong></td>
                <td style="padding: 10px; color: #444;">${escapeHtml(a.email)}</td>
                <td style="padding: 10px;">${phoneMarkup}</td>
                <td style="padding: 10px; color: #555;">${escapeHtml(loc)}</td>
                <td style="padding: 10px; text-align: center;">${Number(a.total_confirmed_bookings ?? 0)}</td>
                <td style="padding: 10px; text-align: center;">${Number(a.total_verified_attended ?? 0)}</td>
                <td style="padding: 10px; text-align: center;">${Number(a.total_reviews_submitted ?? 0)}</td>
                <td style="padding: 10px; text-align: center;">${statusBadge}</td>
                <td style="padding: 10px; text-align: center; white-space: nowrap;">
                  <button class="btn-crayon-yellow" onclick="openAttendeeDetails(${Number(a.user_id)})" style="padding: 3px 8px; font-size: 0.8rem; margin-right:4px;">🔍 Inspect</button>
                  ${statusActionBtn}
                  <button class="btn-sketch-white" onclick="handleAdminDeleteUser(${Number(a.user_id)})" style="padding: 3px 8px; font-size: 0.8rem; color: #dc2626; border-color: #dc2626; margin-left: 4px;" title="Permanently delete user">🗑️</button>
                </td>
              </tr>
            `;
          }).join('');
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="10" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    async function openAttendeeDetails(userId) {
      const modal = document.getElementById('adminAttendeeModal');
      const body = document.getElementById('adminAttendeeModalBody');
      const actionWrap = document.getElementById('adminAttendeeActionWrap');
      if (!modal || !body) return;

      modal.classList.remove('hidden');
      body.innerHTML = '<div style="text-align: center; padding: 24px; color: #777;">Loading attendee profile and history...</div>';
      if (actionWrap) actionWrap.innerHTML = '';

      try {
        const res = await API.getAdminAttendeeDetails(userId);
        if (res && res.attendee) {
          const a = res.attendee;
          const bookings = res.bookings || a.bookings || [];
          const checkIns = res.check_ins || res.checkins || a.checkins || [];
          const reviews = res.reviews || a.reviews || [];
          const loc = [a.city, a.state].filter(Boolean).join(', ') || 'India';
          const regDate = new Date(a.created_at).toLocaleDateString('en-IN', { dateStyle: 'medium' });

          const isSuspended = a.account_status === 'suspended';
          const statusBadge = isSuspended
            ? '<span class="status-badge" style="background:#ffebee; color:#c62828;">Suspended</span>'
            : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32;">Active</span>';

          body.innerHTML = `
            <!-- Header Card -->
            <div class="admin-modal-user-card" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; padding:12px 14px; border-radius:10px;">
              <div>
                <h2 style="margin:0; font-size:1.4rem;">${escapeHtml(a.name)} <span class="admin-modal-id-tag">(#${Number(a.user_id)})</span></h2>
                <div class="admin-modal-role" style="font-size:0.92rem; margin-top:2px;">${escapeHtml(a.email)} • <strong>${escapeHtml(a.phone_number || 'No phone')}</strong></div>
                <div class="admin-modal-meta" style="font-size:0.88rem; margin-top:2px;">Location: ${escapeHtml(loc)} • Member since: ${escapeHtml(regDate)}</div>
              </div>
              <div>${statusBadge}</div>
            </div>

            <!-- Booking History -->
            <div style="margin-bottom:14px;">
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">🎟️ Booking History (${bookings.length})</h4>
              <div class="admin-modal-table-wrap" style="max-height:160px; overflow-y:auto; border-radius:8px;">
                <table class="admin-modal-table" style="width:100%; border-collapse:collapse; font-size:0.85rem; text-align:left;">
                  <thead>
                    <tr>
                      <th style="padding:6px 8px;">Event</th>
                      <th style="padding:6px 8px;">Date</th>
                      <th style="padding:6px 8px; text-align:center;">Status</th>
                      <th style="padding:6px 8px; text-align:right;">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(bookings.length > 0) ? bookings.map(b => `
                      <tr>
                        <td style="padding:6px 8px;"><strong>${escapeHtml(b.event?.title || 'Event #' + b.event_id)}</strong></td>
                        <td style="padding:6px 8px;">${b.registered_at ? escapeHtml(new Date(b.registered_at).toLocaleDateString('en-IN')) : 'Not available'}</td>
                        <td style="padding:6px 8px; text-align:center;">${escapeHtml(b.registration_status || b.status || 'Unknown')}</td>
                        <td style="padding:6px 8px; text-align:right;">₹${(Number(b.payment?.amount ?? b.total_amount ?? b.event?.price) || 0).toFixed(2)}</td>
                      </tr>
                    `).join('') : '<tr><td colspan="4" style="padding:10px; text-align:center;" class="admin-modal-empty-note">No bookings recorded.</td></tr>'}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Verified Check-in Log -->
            <div style="margin-bottom:14px;">
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">✅ Verified Attendance Log (${checkIns.length})</h4>
              <div class="admin-modal-scroll-box" style="max-height:120px; overflow-y:auto; border-radius:8px; padding:6px 8px; font-size:0.88rem;">
                ${(checkIns.length > 0) ? checkIns.map(c => `
                  <div class="admin-modal-log-item" style="padding:6px 0;">
                    <strong class="admin-modal-log-title">${escapeHtml(c.event?.title || 'Event #' + c.event_id)}</strong> — Check-in verified at ${c.checked_in_at ? escapeHtml(new Date(c.checked_in_at).toLocaleString('en-IN')) : 'time unavailable'}${c.scanner?.name ? ` by ${escapeHtml(c.scanner.name)}` : ''}
                  </div>
                `).join('') : '<div style="text-align:center; padding:8px;" class="admin-modal-empty-note">No verified check-ins recorded yet.</div>'}
              </div>
            </div>

            <!-- Reviews Written -->
            <div>
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">⭐ Submitted Reviews (${reviews.length})</h4>
              <div class="admin-modal-scroll-box" style="max-height:120px; overflow-y:auto; border-radius:8px; padding:6px 8px; font-size:0.88rem;">
                ${(reviews.length > 0) ? reviews.map(r => `
                  <div class="admin-modal-log-item" style="padding:6px 0;">
                    <span class="admin-modal-rating">${'★'.repeat(Math.max(0, Math.min(5, Number(r.rating) || 0)))}${'☆'.repeat(Math.max(0, 5 - (Number(r.rating) || 0)))}</span> — <em>"${escapeHtml(r.comment || 'No comment')}"</em>
                    <span class="admin-modal-meta" style="font-size:0.78rem; margin-left:6px;">(${escapeHtml(new Date(r.created_at).toLocaleDateString('en-IN'))})</span>
                  </div>
                `).join('') : '<div style="text-align:center; padding:8px;" class="admin-modal-empty-note">No reviews submitted.</div>'}
              </div>
            </div>
          `;

          if (actionWrap) {
            actionWrap.innerHTML = isSuspended
              ? `<button class="btn-crayon-yellow" onclick="handleToggleUserStatus(${a.user_id}, 'active'); closeAdminAttendeeModal();" style="background:#e8f5e9; border-color:#2e7d32; color:#1b5e20; padding:5px 14px;">Reactivate Account ✅</button>`
              : `<button class="btn-sketch-white" onclick="handleToggleUserStatus(${a.user_id}, 'suspended'); closeAdminAttendeeModal();" style="color:#b71540; border-color:#b71540; padding:5px 14px;">Suspend Account 🚫</button>`;
          }
        }
      } catch (err) {
        body.innerHTML = `<div style="color:#b71540; padding:20px; text-align:center;">Error: ${err.message}</div>`;
      }
    }

    function closeAdminAttendeeModal() {
      const modal = document.getElementById('adminAttendeeModal');
      if (modal) modal.classList.add('hidden');
    }

    async function handleToggleUserStatus(userId, newStatus) {
      const verb = newStatus === 'suspended' ? 'suspend' : 'reactivate';
      const reason = prompt(`Enter administrative reason to ${verb} User #${userId}:`, newStatus === 'suspended' ? 'Terms violation / abusive behavior' : 'Account restored after audit review');
      if (reason === null) return;

      try {
        await API.updateUserStatus(userId, newStatus, reason);
        showToast(`User #${userId} status marked as ${newStatus}.`);
        loadAdminAttendees();
        loadAdminOrganizers();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || `Could not ${verb} user.`);
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 5. TAB 3: ORGANIZER MANAGEMENT
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminOrganizerSearch() {
      clearTimeout(adminOrganizerSearchTimer);
      adminOrganizerSearchTimer = setTimeout(() => loadAdminOrganizers(), 300);
    }

    async function loadAdminOrganizers() {
      const tbody = document.getElementById('adminOrganizersTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="12" style="padding: 24px; text-align: center; color: #777;">Loading organizers...</td></tr>';

      const search = document.getElementById('adminOrganizerSearchInput')?.value || '';
      const status = document.getElementById('adminOrganizerStatusFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}&limit=100`;

      try {
        const res = await API.getAdminOrganizers(qs);
        if (res && res.organizers) {
          if (res.organizers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="12" style="padding: 24px; text-align: center; color: #777;">No organizers found matching criteria.</td></tr>';
            return;
          }

          tbody.innerHTML = res.organizers.map(o => {
            const isSuspended = o.account_status === 'suspended';
            const statusBadge = isSuspended
              ? '<span class="status-badge" style="background:#ffebee; color:#c62828; border-color:#e57373;">Suspended</span>'
              : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#81c784;">Active</span>';

            let statusActionBtn = isSuspended
              ? `<button class="btn-crayon-yellow" onclick="handleToggleUserStatus(${o.user_id}, 'active')" style="padding: 3px 8px; font-size: 0.8rem; background: #e8f5e9; border-color: #2e7d32; color: #1b5e20;">Reactivate ✅</button>`
              : `<button class="btn-sketch-white" onclick="handleToggleUserStatus(${o.user_id}, 'suspended')" style="padding: 3px 8px; font-size: 0.8rem; color: #b71540; border-color: #b71540;">Suspend 🚫</button>`;

            return `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: 700;">#${Number(o.user_id)}</td>
                <td style="padding: 10px;"><strong>${escapeHtml(o.name)}</strong></td>
                <td style="padding: 10px; color: #444;">${escapeHtml(o.business_name || '-')}</td>
                <td style="padding: 10px; color: #555;">${escapeHtml(o.email)}</td>
                <td style="padding: 10px; text-align: center;">${Number(o.total_events_created) || 0} <span style="font-size:0.78rem; color:#666;">(${Number(o.published_events) || 0} pub)</span></td>
                <td style="padding: 10px; text-align: center;">${Number(o.total_confirmed_bookings) || 0}</td>
                <td style="padding: 10px; text-align: center;">${Number(o.total_verified_attendance) || 0}</td>
                <td style="padding: 10px; text-align: center; font-weight:700; color:#f59f00;">${escapeHtml(o.average_rating)} ⭐</td>
                <td style="padding: 10px; text-align: right;">₹${parseFloat(o.gross_revenue || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: right; font-weight:700; color:#2e7d32;">₹${parseFloat(o.net_estimated_earnings || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: center;">${statusBadge}</td>
                <td style="padding: 10px; text-align: center; white-space: nowrap;">
                  <button class="btn-crayon-yellow" onclick="openOrganizerDetails(${Number(o.user_id)})" style="padding: 3px 8px; font-size: 0.8rem; margin-right:4px;">🔍 Performance</button>
                  ${statusActionBtn}
                <button class="btn-sketch-white" onclick="handleAdminDeleteUser(${Number(o.user_id)})" style="padding: 3px 8px; font-size: 0.8rem; color: #dc2626; border-color: #dc2626; margin-left: 4px;" title="Permanently delete organizer">🗑️</button></td>
              </tr>
            `;
          }).join('');
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="12" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    async function openOrganizerDetails(userId) {
      const modal = document.getElementById('adminOrganizerModal');
      const body = document.getElementById('adminOrganizerModalBody');
      const actionWrap = document.getElementById('adminOrganizerActionWrap');
      if (!modal || !body) return;

      modal.classList.remove('hidden');
      body.innerHTML = '<div style="text-align: center; padding: 24px; color: #777;">Loading organizer performance breakdown...</div>';
      if (actionWrap) actionWrap.innerHTML = '';

      try {
        const res = await API.getAdminOrganizerDetails(userId);
        if (res && res.organizer) {
          const o = { ...res.organizer, ...res.financial_summary,
            net_earnings: res.financial_summary?.net_estimated_earnings || 0,
            avg_rating: res.reviews_summary?.average_rating || 0, total_reviews: res.reviews_summary?.total_reviews || 0,
            events: res.events || [], complaints: res.complaints || [] };
          const isSuspended = o.account_status === 'suspended';
          const statusBadge = isSuspended
            ? '<span class="status-badge" style="background:#ffebee; color:#c62828;">Suspended</span>'
            : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32;">Active</span>';

          body.innerHTML = `
            <!-- Organizer Header Card -->
            <div class="admin-modal-user-card" style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:14px; padding:12px 14px; border-radius:10px;">
              <div>
                <h2 style="margin:0; font-size:1.4rem;">${escapeHtml(o.name)} <span class="admin-modal-id-tag">(#${Number(o.user_id)})</span></h2>
                <div class="admin-modal-role" style="font-size:0.95rem; font-weight:700; margin-top:2px;">${escapeHtml(o.business_name || 'Individual Organizer')}</div>
                <div class="admin-modal-meta" style="font-size:0.88rem; margin-top:2px;">${escapeHtml(o.email)} • Rating: <strong class="admin-modal-rating">${escapeHtml(o.avg_rating)} ⭐</strong> (${Number(o.total_reviews) || 0} reviews)</div>
              </div>
              <div>${statusBadge}</div>
            </div>

            <!-- Financial Performance Card -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-bottom:16px;">
              <div class="admin-stat-card admin-stat-revenue" style="padding:10px; border-radius:8px; text-align:center;">
                <div class="admin-stat-label">GROSS REVENUE</div>
                <div class="admin-stat-value">₹${parseFloat(o.gross_revenue || 0).toFixed(2)}</div>
              </div>
              <div class="admin-stat-card admin-stat-refunds" style="padding:10px; border-radius:8px; text-align:center;">
                <div class="admin-stat-label">REFUNDS</div>
                <div class="admin-stat-value">₹${parseFloat(o.total_refunds || 0).toFixed(2)}</div>
              </div>
              <div class="admin-stat-card admin-stat-net" style="padding:10px; border-radius:8px; text-align:center;">
                <div class="admin-stat-label">NET EARNINGS</div>
                <div class="admin-stat-value">₹${parseFloat(o.net_earnings || 0).toFixed(2)}</div>
              </div>
            </div>

            <!-- Created Events List -->
            <div style="margin-bottom:14px;">
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">🎭 Hosted Events (${o.events?.length || 0})</h4>
              <div class="admin-modal-table-wrap" style="max-height:160px; overflow-y:auto; border-radius:8px;">
                <table class="admin-modal-table" style="width:100%; border-collapse:collapse; font-size:0.85rem; text-align:left;">
                  <thead>
                    <tr>
                      <th style="padding:6px 8px;">Title</th>
                      <th style="padding:6px 8px;">Date</th>
                      <th style="padding:6px 8px; text-align:center;">Status</th>
                      <th style="padding:6px 8px; text-align:center;">Bookings</th>
                      <th style="padding:6px 8px; text-align:center;">Check-Ins</th>
                      <th style="padding:6px 8px; text-align:right;">Sales</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(o.events && o.events.length > 0) ? o.events.map(ev => `
                      <tr>
                        <td style="padding:6px 8px;"><strong>${escapeHtml(ev.title)}</strong></td>
                        <td style="padding:6px 8px;">${escapeHtml(new Date(ev.start_datetime).toLocaleDateString('en-IN'))}</td>
                        <td style="padding:6px 8px; text-align:center;">${escapeHtml(ev.status)}</td>
                        <td style="padding:6px 8px; text-align:center;">${Number(ev.confirmed_bookings) || 0}</td>
                        <td style="padding:6px 8px; text-align:center;">${Number(ev.verified_checkins) || 0}</td>
                        <td style="padding:6px 8px; text-align:right;">₹${parseFloat(ev.gross_revenue || 0).toFixed(2)}</td>
                      </tr>
                    `).join('') : '<tr><td colspan="6" style="padding:10px; text-align:center;" class="admin-modal-empty-note">No events created yet.</td></tr>'}
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Complaints / Reports -->
            <div>
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">🚩 Moderation Reports & Complaints (${o.complaints?.length || 0})</h4>
              <div class="admin-modal-scroll-box" style="max-height:100px; overflow-y:auto; border-radius:8px; padding:6px 8px; font-size:0.88rem;">
                ${(o.complaints && o.complaints.length > 0) ? o.complaints.map(c => `
                  <div class="admin-modal-log-item" style="padding:6px 0;">
                    <strong class="admin-modal-log-title">Report #${Number(c.report_id)}</strong> (${escapeHtml(c.reason)}) — <span class="admin-modal-log-status">Status: ${escapeHtml(c.status)}</span>
                    <div class="admin-modal-log-desc" style="font-size:0.8rem; margin-top:2px;">${escapeHtml(c.description || 'No additional details')}</div>
                  </div>
                `).join('') : '<div style="text-align:center; padding:8px;" class="admin-modal-empty-note">Zero community complaints recorded. Good standing! 🌟</div>'}
              </div>
            </div>
          `;

          if (actionWrap) {
            actionWrap.innerHTML = isSuspended
              ? `<button class="btn-crayon-yellow" onclick="handleToggleUserStatus(${o.user_id}, 'active'); closeAdminOrganizerModal();" style="background:#e8f5e9; border-color:#2e7d32; color:#1b5e20; padding:5px 14px;">Reactivate Account ✅</button>`
              : `<button class="btn-sketch-white" onclick="handleToggleUserStatus(${o.user_id}, 'suspended'); closeAdminOrganizerModal();" style="color:#b71540; border-color:#b71540; padding:5px 14px;">Suspend Account 🚫</button>`;
          }
        }
      } catch (err) {
        body.innerHTML = `<div style="color:#b71540; padding:20px; text-align:center;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    function closeAdminOrganizerModal() {
      const modal = document.getElementById('adminOrganizerModal');
      if (modal) modal.classList.add('hidden');
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 6. TAB 4: ORGANIZER EARNINGS & REVENUE TRACKING
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminEarningsSearch() {
      clearTimeout(adminEarningsSearchTimer);
      adminEarningsSearchTimer = setTimeout(() => loadAdminEarnings(), 300);
    }

    async function loadAdminEarnings() {
      const tbody = document.getElementById('adminEarningsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">Loading earnings ledger...</td></tr>';

      const search = document.getElementById('adminEarningsSearchInput')?.value || '';
      const timeFilter = document.getElementById('adminEarningsTimeFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&timeFilter=${encodeURIComponent(timeFilter)}&limit=100`;

      try {
        const res = await API.getAdminOrganizerEarnings(qs);
        const commTh = document.getElementById('admEarningsThCommission');
        if (commTh && res && res.commission_percent !== undefined) {
          commTh.textContent = `Platform Fee (${res.commission_percent}%)`;
        }
        const gatewayNotice = document.getElementById('admEarningsGatewayNotice');
        if (gatewayNotice && res.notice) {
          gatewayNotice.textContent = res.notice;
        }
        if (res && res.organizers) {
          adminEarningsCache = res.organizers;

          if (res.organizers.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">No organizer earnings recorded for this selection.</td></tr>';
            return;
          }

          tbody.innerHTML = res.organizers.map(o => {
            return `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: 700;">#${Number(o.organizer_id)}</td>
                <td style="padding: 10px;"><strong>${escapeHtml(o.name)}</strong></td>
                <td style="padding: 10px; color: #555;">${escapeHtml(o.business_name || '-')}</td>
                <td style="padding: 10px; text-align: center;">${Number(o.total_paid_bookings) || 0}</td>
                <td style="padding: 10px; text-align: right;">₹${parseFloat(o.gross_booking_revenue || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: right; color:#c62828;">-₹${parseFloat(o.total_refunds || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: right; color:#00838f;">-₹${parseFloat(o.platform_commission_amount || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: right; font-weight:800; color:#2e7d32;">₹${parseFloat(o.net_estimated_earnings || 0).toFixed(2)}</td>
                <td style="padding: 10px; text-align: center;">
                  <span style="font-size:0.8rem; background:#e8f5e9; color:#1b5e20; border:1px solid #4ade80; padding:2px 8px; border-radius:12px;">${escapeHtml(o.payout_status || 'Direct Bank Settlement (Configured) 💼')}</span>
                </td>
              </tr>
            `;
          }).join('');
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="9" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    function exportAdminEarningsCSV() {
      if (!adminEarningsCache || adminEarningsCache.length === 0) {
        showToast('No earnings records to export.');
        return;
      }

      const headers = ['Organizer ID', 'Organizer Name', 'Business Name', 'Paid Bookings', 'Gross Booking Revenue (INR)', 'Refunds (INR)', 'Platform Fee (INR)', 'Net Estimated Earnings (INR)', 'Settlement Mode'];
      const rows = adminEarningsCache.map(o => [
        o.organizer_id,
        `"${(o.name || '').replace(/"/g, '""')}"`,
        `"${(o.business_name || '').replace(/"/g, '""')}"`,
        o.total_paid_bookings,
        parseFloat(o.gross_booking_revenue || 0).toFixed(2),
        parseFloat(o.total_refunds || 0).toFixed(2),
        parseFloat(o.platform_commission_amount || 0).toFixed(2),
        parseFloat(o.net_estimated_earnings || 0).toFixed(2),
        `"Direct Bank Settlement (Configured)"`
      ]);

      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      downloadCSVFile(`meetior_organizer_earnings_${new Date().toISOString().split('T')[0]}.csv`, csv);
      showToast('Organizer earnings CSV exported successfully! 📥');
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 7. TAB 5: EVENTS MODERATION & GOVERNANCE
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminEventSearch() {
      clearTimeout(adminEventSearchTimer);
      adminEventSearchTimer = setTimeout(() => loadAdminEvents(), 300);
    }

    async function loadAdminEvents() {
      const tbody = document.getElementById('adminEventsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">Loading events...</td></tr>';

      const search = document.getElementById('adminEventSearchInput')?.value || '';
      const modStatus = document.getElementById('adminEventModStatusFilter')?.value || 'all';
      const lifecycle = document.getElementById('adminEventLifecycleFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&moderation_status=${encodeURIComponent(modStatus)}&status=${encodeURIComponent(lifecycle)}&limit=100`;

      try {
        const res = await API.getAdminEvents(qs);
        if (res && res.events) {
          if (res.events.length === 0) {
            tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">No events found matching your filters.</td></tr>';
            return;
          }

          tbody.innerHTML = res.events.map(ev => {
            const isHidden = ev.moderation_status === 'Hidden';
            const modBadge = isHidden
              ? '<span class="status-badge" style="background:#ffebee; color:#c62828; border-color:#e57373;">Hidden</span>'
              : (ev.moderation_status === 'UnderReview'
                ? '<span class="status-badge" style="background:#fff3e0; color:#e65100; border-color:#ffb74d;">Under Review</span>'
                : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#81c784;">Approved</span>');

            const dateStr = ev.start_datetime ? new Date(ev.start_datetime).toLocaleDateString('en-IN', { month:'short', day:'numeric' }) : 'Upcoming';
            const city = ev.location?.city || 'Ahmedabad';
            const price = parseFloat(ev.price || 0) === 0 ? 'FREE' : `₹${parseFloat(ev.price).toFixed(2)}`;

            let actionBtn = isHidden
              ? `<button class="btn-crayon-yellow" onclick="handleModerateEvent(${ev.event_id}, 'Approved', 'Restored by administrator')" style="padding: 3px 8px; font-size: 0.8rem; background: #e8f5e9; border-color: #2e7d32; color: #1b5e20;">Restore ✅</button>`
              : `<button class="btn-sketch-white" onclick="handleModerateEvent(${ev.event_id}, 'Hidden', 'Flagged by administrator')" style="padding: 3px 8px; font-size: 0.8rem; color: #b71540; border-color: #b71540;">Hide 👁️‍🗨️</button>`;

            return `
              <tr style="border-bottom: 1px solid #ddd;">
                <td style="padding: 10px; font-weight: 700;">#${Number(ev.event_id)}</td>
                <td style="padding: 10px;"><strong>${escapeHtml(ev.title)}</strong></td>
                <td style="padding: 10px; color: #444;">${escapeHtml(ev.organizer?.name || 'Organizer')}</td>
                <td style="padding: 10px; color: #555;">${escapeHtml(city)}</td>
                <td style="padding: 10px; color: #666; font-size: 0.88rem;">${escapeHtml(dateStr)}</td>
                <td style="padding: 10px; text-align: center; font-weight:700;">${escapeHtml(price)}</td>
                <td style="padding: 10px; text-align: center;">${Number(ev.confirmed_bookings) || 0} / ${escapeHtml(ev.capacity || '∞')}</td>
                <td style="padding: 10px; text-align: center;"><span style="font-size:0.85rem; font-weight:700;">${escapeHtml(ev.status)}</span></td>
                <td style="padding: 10px; text-align: center;">${modBadge}</td>
                <td style="padding: 10px; text-align: center; white-space: nowrap;">
                  <button class="btn-crayon-yellow" onclick="openAdminEventInspection(${Number(ev.event_id)})" style="padding: 3px 8px; font-size: 0.8rem; margin-right:4px;">🔍 Inspect</button>
                  ${actionBtn}
                  <button class="btn-sketch-white" onclick="handleAdminDeleteEvent(${Number(ev.event_id)})" style="padding: 3px 8px; font-size: 0.8rem; color: #dc2626; border-color: #dc2626; margin-left: 4px;" title="Permanently delete event">🗑️</button>
                </td>
              </tr>
            `;
          }).join('');
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="10" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    async function openAdminEventInspection(eventId) {
      const modal = document.getElementById('adminEventModal');
      const body = document.getElementById('adminEventModalBody');
      const actionWrap = document.getElementById('adminEventActionWrap');
      if (!modal || !body) return;

      modal.classList.remove('hidden');
      body.innerHTML = '<div style="text-align: center; padding: 24px; color: #777;">Loading event details...</div>';
      if (actionWrap) actionWrap.innerHTML = '';

      try {
        const res = await API.getAdminEventDetails(eventId);
        if (res && res.event) {
          const ev = { ...res.event, registrations: res.registrations || [] };
          const mapUrl = ev.location?.formatted_address
            ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.location.formatted_address + ' ' + (ev.location.city || ''))}`
            : 'https://maps.google.com';

          const bannerHtml = (ev.banner_url && /^(https?:\/\/|\/)/i.test(String(ev.banner_url)))
            ? `<img src="${escapeHtml(ev.banner_url)}" alt="Event Banner" style="width:100%; max-height:200px; object-fit:cover; border-radius:10px; border:2px solid #222; margin-bottom:12px;"/>`
            : '';

          body.innerHTML = `
            ${bannerHtml}
            <div style="margin-bottom:12px;">
              <h2 style="margin:0 0 4px; font-size:1.5rem;">${escapeHtml(ev.title)} <span class="admin-modal-id-tag">(#${Number(ev.event_id)})</span></h2>
              <div class="admin-modal-role" style="font-size:0.92rem;">Hosted by: <strong>${escapeHtml(ev.organizer?.name || 'Organizer')}</strong> • Category: <strong>${escapeHtml(ev.category?.name || 'Community')}</strong></div>
            </div>

            <div class="admin-modal-user-card" style="padding:12px; border-radius:8px; margin-bottom:14px; font-size:0.92rem;">
              <div style="margin-bottom:4px;"><strong>📅 Date & Time:</strong> ${escapeHtml(new Date(ev.start_datetime).toLocaleString('en-IN'))}</div>
              <div style="margin-bottom:4px;">
                <strong>📍 Venue:</strong> ${escapeHtml(ev.location?.formatted_address || 'TBA')}, ${escapeHtml(ev.location?.city || '')}
                <a href="${escapeHtml(mapUrl)}" target="_blank" rel="noopener noreferrer" style="color:#2563eb; font-weight:700; margin-left:8px; text-decoration:underline;">
                  🗺️ Open in Google Maps ↗
                </a>
              </div>
              <div><strong>💵 Price:</strong> ${parseFloat(ev.price || 0) === 0 ? 'FREE' : '₹' + parseFloat(ev.price).toFixed(2)} • <strong>Capacity:</strong> ${escapeHtml(ev.capacity || 'Unlimited')}</div>
            </div>

            <div style="margin-bottom:14px;">
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">📝 Description</h4>
              <div class="admin-modal-scroll-box" style="font-size:0.92rem; line-height:1.5; padding:10px; border-radius:8px; max-height:100px; overflow-y:auto;">
                ${escapeHtml(ev.description || 'No description provided.')}
              </div>
            </div>

            <div>
              <h4 class="admin-modal-section-title" style="margin:0 0 6px; font-size:1.05rem;">👥 Confirmed Registrations (${ev.registrations?.length || 0})</h4>
              <div class="admin-modal-table-wrap" style="max-height:120px; overflow-y:auto; border-radius:8px;">
                <table class="admin-modal-table" style="width:100%; border-collapse:collapse; font-size:0.85rem; text-align:left;">
                  <thead>
                    <tr>
                      <th style="padding:6px 8px;">Attendee</th>
                      <th style="padding:6px 8px;">Email</th>
                      <th style="padding:6px 8px; text-align:center;">Pass Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${(ev.registrations && ev.registrations.length > 0) ? ev.registrations.map(r => `
                      <tr>
                        <td style="padding:6px 8px;">${escapeHtml(r.user?.name || 'User #' + r.user_id)}</td>
                        <td style="padding:6px 8px;">${escapeHtml(r.user?.email || '-')}</td>
                        <td style="padding:6px 8px; text-align:center;">${escapeHtml(r.ticket?.ticket_status || r.registration_status)}</td>
                      </tr>
                    `).join('') : '<tr><td colspan="3" style="padding:10px; text-align:center;" class="admin-modal-empty-note">No registrations yet.</td></tr>'}
                  </tbody>
                </table>
              </div>
            </div>
          `;

          if (actionWrap) {
            actionWrap.innerHTML = `
              <button class="btn-crayon-yellow" onclick="handleModerateEvent(${Number(ev.event_id)}, 'Approved', 'Approved in moderation review'); closeAdminEventModal();" style="padding:5px 12px; font-size:0.85rem;">Approve ✅</button>
              <button class="btn-sketch-white" onclick="handleModerateEvent(${Number(ev.event_id)}, 'UnderReview', 'Under administrative investigation'); closeAdminEventModal();" style="padding:5px 12px; font-size:0.85rem; color:#e65100;">Under Review ⏳</button>
              <button class="btn-sketch-white" onclick="handleModerateEvent(${Number(ev.event_id)}, 'Hidden', 'Content violation flagged'); closeAdminEventModal();" style="padding:5px 12px; font-size:0.85rem; color:#b71540;">Hide Event 👁️‍🗨️</button>
            `;
          }
        }
      } catch (err) {
        body.innerHTML = `<div style="color:#b71540; padding:20px; text-align:center;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    function closeAdminEventModal() {
      const modal = document.getElementById('adminEventModal');
      if (modal) modal.classList.add('hidden');
    }

    async function handleModerateEvent(eventId, newModStatus, defaultReason) {
      const reason = prompt(`Enter reason for marking event #${eventId} as "${newModStatus}":`, defaultReason || 'Administrative moderation decision');
      if (reason === null) return;

      try {
        await API.moderateEvent(eventId, newModStatus, reason);
        showToast(`Event #${eventId} updated to "${newModStatus}".`);
        loadAdminEvents();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || 'Could not moderate event.');
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 8. TAB 6: ACTUAL ATTENDANCE TRACKING & NO-SHOW AUDIT
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminAttendanceSearch() {
      clearTimeout(adminAttendanceSearchTimer);
      adminAttendanceSearchTimer = setTimeout(() => loadAdminAttendance(), 300);
    }

    async function loadAdminAttendance() {
      const tbody = document.getElementById('adminAttendanceTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">Loading attendance data...</td></tr>';

      const search = document.getElementById('adminAttendanceSearchInput')?.value || '';
      const qs = `?search=${encodeURIComponent(search)}&limit=100`;

      try {
        const res = await API.getAdminAttendance(qs);
        if (res) {
          if (res.summary) {
            document.getElementById('admAttSummaryCheckins').textContent = res.summary.total_verified_checkins ?? 0;
            document.getElementById('admAttSummaryBookings').textContent = res.summary.total_eligible_confirmed ?? res.summary.total_confirmed_bookings ?? 0;
            document.getElementById('admAttSummaryRate').textContent = `${Number(res.summary.platform_attendance_rate ?? res.summary.overall_attendance_rate) || 0}%`;
            document.getElementById('admAttSummaryNoShows').textContent = res.summary.total_no_shows ?? 0;
          }

          const attendanceRows = res.events || res.attendance_list || [];
          if (Array.isArray(attendanceRows)) {
            adminAttendanceCache = attendanceRows;

            if (attendanceRows.length === 0) {
              tbody.innerHTML = '<tr><td colspan="10" style="padding: 24px; text-align: center; color: #777;">No attendance records found matching filters.</td></tr>';
              return;
            }

            tbody.innerHTML = attendanceRows.map(a => {
              const eventDate = a.event_date || a.date;
              const parsedEventDate = eventDate ? new Date(eventDate) : null;
              const dateStr = parsedEventDate && !Number.isNaN(parsedEventDate.getTime())
                ? parsedEventDate.toLocaleDateString('en-IN', { month:'short', day:'numeric' })
                : '-';
              const rateValue = Number(a.attendance_rate_percent ?? a.attendance_rate) || 0;
              const rate = `${rateValue.toFixed(1)}%`;
              const verifiedCheckins = a.valid_checkins ?? a.verified_checkins ?? 0;

              return `
                <tr style="border-bottom: 1px solid #ddd;">
                  <td style="padding: 10px; font-weight: 700;">#${Number(a.event_id)}</td>
                  <td style="padding: 10px;"><strong>${escapeHtml(a.event_title || a.title || 'Event details unavailable')}</strong></td>
                  <td style="padding: 10px; color: #444;">${escapeHtml(a.organizer_name)}</td>
                  <td style="padding: 10px; color: #555;">${escapeHtml(dateStr)}</td>
                  <td style="padding: 10px; text-align: center;">${escapeHtml(a.capacity || '∞')}</td>
                  <td style="padding: 10px; text-align: center; font-weight:700;">${Number(a.confirmed_bookings ?? 0)}</td>
                  <td style="padding: 10px; text-align: center; font-weight:700; color:#2e7d32;">${Number(verifiedCheckins) || 0}</td>
                  <td style="padding: 10px; text-align: center; color:#c62828;">${Number(a.no_shows ?? 0)}</td>
                  <td style="padding: 10px; text-align: center; font-weight:800; color:#1e90ff;">${escapeHtml(rate)}</td>
                  <td style="padding: 10px; text-align: center;">
                    <span style="font-size:0.8rem; font-weight:700;">${escapeHtml(a.status || 'Unknown')}</span>
                  </td>
                </tr>
              `;
            }).join('');
          }
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="10" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    function exportAdminAttendanceCSV() {
      if (!adminAttendanceCache || adminAttendanceCache.length === 0) {
        showToast('No attendance records to export.');
        return;
      }

      const headers = ['Event ID', 'Event Title', 'Organizer', 'Date', 'Capacity', 'Confirmed Bookings', 'Verified Check-Ins', 'No-Shows', 'Attendance Rate (%)', 'Status'];
      const rows = adminAttendanceCache.map(a => [
        a.event_id,
        `"${(a.event_title || a.title || '').replace(/"/g, '""')}"`,
        `"${(a.organizer_name || '').replace(/"/g, '""')}"`,
        (a.event_date || a.date) && !Number.isNaN(new Date(a.event_date || a.date).getTime())
          ? new Date(a.event_date || a.date).toISOString().split('T')[0]
          : '',
        a.capacity || 0,
        a.confirmed_bookings ?? 0,
        a.valid_checkins ?? a.verified_checkins ?? 0,
        a.no_shows ?? 0,
        (Number(a.attendance_rate_percent ?? a.attendance_rate) || 0).toFixed(1),
        a.status
      ]);

      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      downloadCSVFile(`meetior_attendance_report_${new Date().toISOString().split('T')[0]}.csv`, csv);
      showToast('Attendance report exported to CSV! 📥');
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 9. TAB 7: REVIEWS & RATINGS MANAGEMENT
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminReviewSearch() {
      clearTimeout(adminReviewSearchTimer);
      adminReviewSearchTimer = setTimeout(() => loadAdminReviews(), 300);
    }

    async function loadAdminReviews() {
      const tbody = document.getElementById('adminReviewsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">Loading reviews...</td></tr>';

      const search = document.getElementById('adminReviewSearchInput')?.value || '';
      const rating = document.getElementById('adminReviewRatingFilter')?.value || 'all';
      const status = document.getElementById('adminReviewStatusFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&rating=${encodeURIComponent(rating)}&status=${encodeURIComponent(status)}&limit=100`;

      try {
        const res = await API.getAdminReviews(qs);
        if (res) {
          if (res.stats) {
            document.getElementById('admRevSummaryAvg').textContent = res.stats.average_rating;
            document.getElementById('admRevSummaryTotal').textContent = `Based on ${res.stats.total_reviews} submitted reviews`;

            // Distribution bars
            const distBox = document.getElementById('admRevDistContainer');
            if (distBox && res.stats.distribution) {
              const d = res.stats.distribution;
              const total = Math.max(res.stats.total_reviews, 1);

              distBox.innerHTML = [5, 4, 3, 2, 1].map(star => {
                const count = d[star] || 0;
                const pct = Math.round((count / total) * 100);
                return `
                  <div style="display:flex; align-items:center; gap:8px;">
                    <span style="width:24px; font-weight:700;">${star}★</span>
                    <div style="flex:1; height:12px; background:#eee; border-radius:6px; overflow:hidden;">
                      <div style="height:100%; width:${pct}%; background:#f59f00;"></div>
                    </div>
                    <span style="font-size:0.8rem; color:#666; width:45px; text-align:right;">${count} (${pct}%)</span>
                  </div>
                `;
              }).join('');
            }
          }

          if (res.reviews) {
            if (res.reviews.length === 0) {
              tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">No reviews found matching criteria.</td></tr>';
              return;
            }

            tbody.innerHTML = res.reviews.map(r => {
              const isFlagged = r.status === 'flagged';
              const isHidden = r.status === 'hidden';
              const statusBadge = isHidden
                ? '<span class="status-badge" style="background:#ffebee; color:#c62828;">Hidden</span>'
                : (isFlagged
                  ? '<span class="status-badge" style="background:#fff3e0; color:#e65100;">Flagged</span>'
                  : '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32;">Approved</span>');

              const stars = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
              const dateStr = new Date(r.created_at).toLocaleDateString('en-IN');

              return `
                <tr style="border-bottom: 1px solid #ddd;">
                  <td style="padding: 10px; font-weight: 700;">#${Number(r.review_id)}</td>
                  <td style="padding: 10px;"><strong>${escapeHtml(r.event?.title || 'Event #' + r.event_id)}</strong></td>
                  <td style="padding: 10px; color: #444;">${escapeHtml(r.event?.organizer?.name || 'Organizer')}</td>
                  <td style="padding: 10px; color: #555;">${escapeHtml(r.reviewer?.name || 'User #' + r.user_id)}</td>
                  <td style="padding: 10px; text-align: center; color:#f59f00; font-weight:700; white-space:nowrap;">${stars}</td>
                  <td style="padding: 10px; max-width:240px; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(r.comment || '')}">${r.comment ? escapeHtml(r.comment) : '<em>No text</em>'}</td>
                  <td style="padding: 10px; color: #666; font-size:0.85rem;">${escapeHtml(dateStr)}</td>
                  <td style="padding: 10px; text-align: center;">${statusBadge}</td>
                  <td style="padding: 10px; text-align: center; white-space:nowrap;">
                    <button class="btn-crayon-yellow" onclick="handleModerateReview(${Number(r.review_id)}, 'approved')" style="padding:2px 6px; font-size:0.78rem; background:#e8f5e9; border-color:#2e7d32; color:#1b5e20;">Approve</button>
                    <button class="btn-sketch-white" onclick="handleModerateReview(${Number(r.review_id)}, 'flagged')" style="padding:2px 6px; font-size:0.78rem; color:#e65100;">Flag</button>
                    <button class="btn-sketch-white" onclick="handleModerateReview(${Number(r.review_id)}, 'hidden')" style="padding:2px 6px; font-size:0.78rem; color:#c62828;">Hide</button>
                  </td>
                </tr>
              `;
            }).join('');
          }
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="9" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    async function handleModerateReview(reviewId, status) {
      const reason = prompt(`Enter reason to mark Review #${reviewId} as "${status}":`, `Review ${status} by administrator`);
      if (reason === null) return;

      try {
        await API.moderateReview(reviewId, status, reason);
        showToast(`Review #${reviewId} updated to "${status}".`);
        loadAdminReviews();
      } catch (err) {
        showToast(err.message || 'Could not moderate review.');
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 10. TAB 8: PAYMENT AND TRANSACTION MANAGEMENT
    // ──────────────────────────────────────────────────────────────────────────
    function handleAdminPaymentSearch() {
      clearTimeout(adminPaymentSearchTimer);
      adminPaymentSearchTimer = setTimeout(() => loadAdminPayments(), 300);
    }

    async function loadAdminPayments() {
      const tbody = document.getElementById('adminPaymentsTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">Loading payments...</td></tr>';

      const search = document.getElementById('adminPaymentSearchInput')?.value || '';
      const status = document.getElementById('adminPaymentStatusFilter')?.value || 'all';
      const qs = `?search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}&limit=100`;

      try {
        const res = await API.getAdminPayments(qs);
        if (res) {
          const summary = res.summary || res.reconciliation || {};
          if (Object.keys(summary).length) {
            document.getElementById('admPaySummaryProcessed').textContent = `₹${(Number(summary.total_processed ?? summary.total_gross_completed) || 0).toFixed(2)}`;
            document.getElementById('admPaySummaryRefunded').textContent = `₹${(Number(summary.total_refunded) || 0).toFixed(2)}`;
            document.getElementById('admPaySummaryNet').textContent = `₹${(Number(summary.net_revenue ?? summary.net_receipts) || 0).toFixed(2)}`;
            if (summary.gateway_mode) {
              const gwEl = document.getElementById('admPayGatewayMode');
              if (gwEl) gwEl.textContent = summary.gateway_mode;
            }
          }

          if (res.payments) {
            adminPaymentsCache = res.payments;

            if (res.payments.length === 0) {
              tbody.innerHTML = '<tr><td colspan="9" style="padding: 24px; text-align: center; color: #777;">No transactions found matching criteria.</td></tr>';
              return;
            }

            tbody.innerHTML = res.payments.map(p => {
              const isCompleted = p.status === 'Completed';
              const isRefunded = p.status === 'Refunded';
              const statusBadge = isRefunded
                ? '<span class="status-badge" style="background:#ffebee; color:#c62828;">Refunded</span>'
                : (isCompleted
                  ? '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32;">Completed</span>'
                  : `<span class="status-badge" style="background:#fff3e0; color:#e65100;">${escapeHtml(p.status)}</span>`);

              const paidAt = p.paid_at || p.created_at;
              const parsedPaidAt = paidAt ? new Date(paidAt) : null;
              const dateStr = parsedPaidAt && !Number.isNaN(parsedPaidAt.getTime())
                ? parsedPaidAt.toLocaleString('en-IN', { dateStyle:'short', timeStyle:'short' })
                : 'Not available';
              const eventTitle = p.event_title || p.event?.title || (p.event_id ? `Event #${p.event_id}` : 'Event details unavailable');
              const gateway = p.provider || p.gateway || 'Razorpay';
              const transactionMode = p.mode || 'TEST/SIMULATED';

              return `
                <tr style="border-bottom: 1px solid #ddd;">
                  <td style="padding: 10px; font-family:monospace; font-weight:700;">${escapeHtml(p.payment_id)}</td>
                  <td style="padding: 10px; font-family:monospace;">${escapeHtml(p.ticket_number || p.registration?.ticket?.ticket_number || 'REG-' + p.registration_id)}</td>
                  <td style="padding: 10px;"><strong>${escapeHtml(eventTitle)}</strong></td>
                  <td style="padding: 10px; color:#444;">${escapeHtml(p.attendee_name || 'User #' + p.user_id)}</td>
                  <td style="padding: 10px; text-align: right; font-weight:700;">₹${(Number(p.amount) || 0).toFixed(2)}</td>
                  <td style="padding: 10px; text-align: center;">${statusBadge}</td>
                  <td style="padding: 10px; text-align: center; color:#555;">${escapeHtml(gateway)}</td>
                  <td style="padding: 10px; text-align: center;">
                    <span style="font-size:0.75rem; background:#fff3e0; color:#e65100; padding:2px 6px; border-radius:8px; font-weight:700;">${escapeHtml(transactionMode)}</span>
                  </td>
                  <td style="padding: 10px; color: #666; font-size:0.85rem;">${escapeHtml(dateStr)}</td>
                </tr>
              `;
            }).join('');
          }
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="9" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    function exportAdminPaymentsCSV() {
      if (!adminPaymentsCache || adminPaymentsCache.length === 0) {
        showToast('No payment records to export.');
        return;
      }

      const headers = ['Transaction ID', 'Order ID', 'Registration ID', 'Event Title', 'Attendee', 'Amount (INR)', 'Currency', 'Status', 'Gateway', 'Mode', 'Timestamp'];
      const rows = adminPaymentsCache.map(p => [
        p.payment_id,
        `"${p.order_id || ''}"`,
        p.registration_id,
        `"${(p.event_title || p.event?.title || '').replace(/"/g, '""')}"`,
        `"${(p.attendee_name || '').replace(/"/g, '""')}"`,
        (Number(p.amount) || 0).toFixed(2),
        p.currency || 'INR',
        p.status,
        p.provider || p.gateway || 'Razorpay',
        p.mode || 'TEST/SIMULATED',
        (p.paid_at || p.created_at) && !Number.isNaN(new Date(p.paid_at || p.created_at).getTime())
          ? new Date(p.paid_at || p.created_at).toISOString()
          : ''
      ]);

      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      downloadCSVFile(`meetior_transactions_ledger_${new Date().toISOString().split('T')[0]}.csv`, csv);
      showToast('Transactions ledger exported to CSV! 📥');
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 11. TAB 9: PLATFORM FINANCIAL REPORTS & POOL
    // ──────────────────────────────────────────────────────────────────────────
    async function loadAdminFinanceReports() {
      try {
        const res = await API.getAdminFinanceReports();
        if (res && res.overview) {
          const r = { ...res.overview, platform_commission: res.overview.platform_revenue,
            organizer_payout_pool: res.overview.estimated_organizer_earnings,
            top_events: (res.top_events || []).map(ev => ({ ...ev, total_revenue: ev.gross_revenue, tickets_sold: ev.tickets_sold ?? 0 })),
            paid_vs_free_ratio: { ...res.paid_vs_free, total_events: res.paid_vs_free?.total || 0 } };
          document.getElementById('admFinGrossSales').textContent = `₹${parseFloat(r.gross_sales).toFixed(2)}`;
          document.getElementById('admFinTotalRefunds').textContent = `₹${parseFloat(r.total_refunds).toFixed(2)}`;
          document.getElementById('admFinCommission').textContent = `₹${parseFloat(r.platform_commission).toFixed(2)}`;
          document.getElementById('admFinOrganizerPool').textContent = `₹${parseFloat(r.organizer_payout_pool).toFixed(2)}`;
          const finNotice = document.getElementById('admFinCommissionNotice');
          const commRate = r.commission_percent ?? r.platform_commission_percent;
          if (finNotice && commRate !== undefined) {
            finNotice.textContent = `${commRate}% Meetior Platform Fee`;
          }

          // Top Events List
          const topList = document.getElementById('admFinTopEventsList');
          if (topList) {
            if (!r.top_events || r.top_events.length === 0) {
              topList.innerHTML = '<div style="color:#777;">No completed ticket sales yet.</div>';
            } else {
              topList.innerHTML = r.top_events.map((ev, i) => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 8px; border-bottom:1px dashed #eee;">
                  <div>
                    <span style="font-weight:700; color:#1e90ff; margin-right:6px;">#${i + 1}</span>
                    <strong>${escapeHtml(ev.title)}</strong>
                    <span style="font-size:0.8rem; color:#666; margin-left:6px;">(${Number(ev.tickets_sold) || 0} tickets)</span>
                  </div>
                  <strong style="color:#2e7d32;">₹${parseFloat(ev.total_revenue).toFixed(2)}</strong>
                </div>
              `).join('');
            }
          }

          // Ratio Box
          const ratioBox = document.getElementById('admFinRatioBox');
          if (ratioBox && r.paid_vs_free_ratio) {
            const rf = r.paid_vs_free_ratio;
            const paidPct = rf.total_events > 0 ? Math.round((rf.paid_events / rf.total_events) * 100) : 0;
            const freePct = 100 - paidPct;

            ratioBox.innerHTML = `
              <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.95rem;">
                <span>Paid Events: <strong>${rf.paid_events}</strong> (${paidPct}%)</span>
                <span>Free Events: <strong>${rf.free_events}</strong> (${freePct}%)</span>
              </div>
              <div style="height:18px; border-radius:9px; overflow:hidden; display:flex; border:1.5px solid #222;">
                <div style="width:${paidPct}%; background:#2e7d32;" title="Paid: ${paidPct}%"></div>
                <div style="width:${freePct}%; background:#fab005;" title="Free: ${freePct}%"></div>
              </div>
            `;
          }
        }
      } catch (err) {
        showToast(err.message || 'Could not load financial reports.');
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 12. TAB 10: CONTENT REPORTS & SAFETY MODERATION
    // ──────────────────────────────────────────────────────────────────────────
    async function loadAdminReports() {
      const container = document.getElementById('adminReportsContainer');
      if (!container) return;
      container.innerHTML = '<div class="sketch-box" style="padding: 20px; text-align: center; color: #777;">Loading reports...</div>';

      const status = document.getElementById('adminReportStatusFilter')?.value || 'all';
      const qs = `?status=${encodeURIComponent(status)}`;

      try {
        const res = await API.getAdminReports(qs);
        if (res && res.reports) {
          if (res.reports.length === 0) {
            container.innerHTML = '<div class="sketch-box" style="padding: 24px; text-align: center; color: #777;">🎉 No reports found matching this status! The platform is clean.</div>';
            return;
          }

          container.innerHTML = res.reports.map(r => {
            const isPending = r.status === 'pending';
            const statusBadge = isPending
              ? '<span class="status-badge" style="background:#ffebee; color:#c62828; border-color:#e57373;">Pending Review</span>'
              : (r.status === 'resolved'
                ? '<span class="status-badge" style="background:#e8f5e9; color:#2e7d32; border-color:#81c784;">Resolved</span>'
                : '<span class="status-badge" style="background:#ede7f6; color:#512da8; border-color:#b39ddb;">Dismissed</span>');

            const reporterName = r.reporter ? r.reporter.name : 'Community Member';
            const dateStr = new Date(r.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

            let actionsHtml = '';
            if (isPending) {
              actionsHtml = `
                <div style="display:flex; gap:8px; margin-top:10px; flex-wrap:wrap;">
                  <button class="btn-crayon-yellow" onclick="handleUpdateReport(${r.report_id}, 'resolved')" style="padding: 4px 12px; font-size: 0.88rem;">Mark Resolved ✅</button>
                  <button class="btn-sketch-white" onclick="handleUpdateReport(${r.report_id}, 'dismissed')" style="padding: 4px 12px; font-size: 0.88rem;">Dismiss ❌</button>
                </div>
              `;
            }

            return `
              <div class="sketch-box" style="padding: 16px; background: #fff;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; flex-wrap: wrap; gap: 8px;">
                  <div>
                    <span style="font-weight: 700; font-size: 1.05rem; color: #b71540;">Report #${Number(r.report_id)}</span>
                    <span style="margin-left: 8px; font-size: 0.9rem; color: #555;">Target: <strong>${escapeHtml(r.target_type)} #${Number(r.target_id)}</strong></span>
                  </div>
                  <div>${statusBadge}</div>
                </div>
                <div style="font-size: 0.95rem; margin: 4px 0;"><strong>Reason:</strong> ${escapeHtml(r.reason)}</div>
                ${r.description ? `<div style="font-size: 0.9rem; color: #444; background: #fafafa; border-left: 3px solid #f9ca24; padding: 6px 10px; margin: 6px 0;">${escapeHtml(r.description)}</div>` : ''}
                <div style="display: flex; justify-content: space-between; font-size: 0.82rem; color: #888; margin-top: 8px;">
                  <span>Reported by: ${escapeHtml(reporterName)}</span>
                  <span>${escapeHtml(dateStr)}</span>
                </div>
                ${actionsHtml}
              </div>
            `;
          }).join('');
        }
      } catch (err) {
        container.innerHTML = `<div class="sketch-box" style="padding: 20px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    async function handleUpdateReport(reportId, status) {
      const notes = prompt(`Resolution notes for Report #${reportId}:`, status === 'resolved' ? 'Action taken and resolved' : 'Dismissed as unfounded');
      if (notes === null) return;

      try {
        await API.updateReport(reportId, status, notes);
        showToast(`Report #${reportId} updated to "${status}".`);
        loadAdminReports();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || 'Could not update report.');
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 13. TAB 11: CATEGORIES & LOCATION AUDIT
    // ──────────────────────────────────────────────────────────────────────────
    async function loadAdminCategories() {
      const container = document.getElementById('adminCategoriesList');
      if (!container) return;
      container.innerHTML = '<div style="color: #777;">Loading categories...</div>';

      try {
        const res = await API.getCategories();
        if (res && res.categories) {
          if (res.categories.length === 0) {
            container.innerHTML = '<div style="color: #777;">No categories found.</div>';
            return;
          }

          container.innerHTML = res.categories.map(c => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding: 6px 8px; border-bottom: 1px dashed #eee;">
              <div>
                <span style="font-size: 1.2rem; margin-right: 6px;">${escapeHtml(c.icon || '🎪')}</span>
                <strong>${escapeHtml(c.name)}</strong>
              </div>
              <span style="font-size: 0.8rem; color: #888;">#${Number(c.category_id)}</span>
            <button class="btn-sketch-white" onclick="handleAdminDeleteCategory(${Number(c.category_id)})" style="padding: 2px 6px; font-size: 0.75rem; color: #dc2626; border-color: #dc2626; margin-left: 6px;" title="Delete category">🗑️</button></div>
          `).join('');
        }
      } catch (err) {
        container.innerHTML = `<div style="color: #b71540;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    async function handleCreateCategory(e) {
      e.preventDefault();
      const name = document.getElementById('newCategoryName').value.trim();
      const icon = document.getElementById('newCategoryIcon').value.trim() || '🎪';

      if (!name) return;

      try {
        await API.createCategory({ name, icon });
        showToast(`Category "${name}" created successfully! 🏷️`);
        document.getElementById('newCategoryName').value = '';
        document.getElementById('newCategoryIcon').value = '🎪';
        loadAdminCategories();
      } catch (err) {
        showToast(err.message || 'Could not create category.');
      }
    }

    async function loadAdminLocationAudit() {
      const box = document.getElementById('adminLocationAuditBox');
      if (!box) return;
      box.innerHTML = '<div style="color: #777;">Running location database audit...</div>';

      try {
        const res = await API.getLocationAudit();
        if (res && res.success) {
          box.innerHTML = `
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap:10px; margin-bottom:12px;">
              <div style="background:#e3f2fd; padding:10px; border-radius:8px; text-align:center;">
                <span style="font-size:0.75rem; color:#0d47a1; font-weight:700;">TOTAL CITIES</span>
                <div style="font-size:1.4rem; font-weight:800; color:#1565c0;">${res.totals.cities}</div>
              </div>
              <div style="background:#ede7f6; padding:10px; border-radius:8px; text-align:center;">
                <span style="font-size:0.75rem; color:#4527a0; font-weight:700;">DISTRICTS</span>
                <div style="font-size:1.4rem; font-weight:800; color:#512da8;">${res.totals.districts}</div>
              </div>
              <div style="background:#e8f5e9; padding:10px; border-radius:8px; text-align:center;">
                <span style="font-size:0.75rem; color:#1b5e20; font-weight:700;">STATES</span>
                <div style="font-size:1.4rem; font-weight:800; color:#2e7d32;">${res.totals.states}</div>
              </div>
            </div>
            <div style="margin-top:8px;">
              <strong>Top Event Discovery Cities:</strong>
              <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:4px;">
                ${res.top_cities_with_events.map(c => `<span class="badge" style="color:#263238; background:#fffcf0; border:1px solid #ddd; padding:3px 8px; border-radius:6px;">${escapeHtml(c.city)} (${Number(c.event_count) || 0} events)</span>`).join('')}
              </div>
            </div>
          `;
        }
      } catch (err) {
        box.innerHTML = `<div style="color:#b71540;">Audit error: ${escapeHtml(err.message)}</div>`;
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 14. TAB 12: ADMIN NOTIFICATIONS & BROADCAST ANNOUNCEMENTS
    // ──────────────────────────────────────────────────────────────────────────
    async function loadAdminAlerts() {
      const list = document.getElementById('adminAlertsList');
      if (!list) return;
      list.innerHTML = '<div style="color: #777;">Loading system alerts...</div>';

      try {
        const res = await API.getAdminAlerts();
        if (res && res.alerts) {
          if (res.alerts.length === 0) {
            list.innerHTML = '<div style="color: #2e7d32; padding:10px; text-align:center;">All systems normal. Zero critical alerts! ✅</div>';
            return;
          }

          list.innerHTML = res.alerts.map(a => `
            <div style="padding:10px; border-radius:8px; background:${a.level === 'danger' ? '#ffebee' : '#fff3e0'}; border:1.5px solid ${a.level === 'danger' ? '#c62828' : '#e65100'}; font-size:0.88rem;">
              <strong>${escapeHtml(a.title)}</strong>
              <div style="font-size:0.82rem; color:#444; margin-top:2px;">${escapeHtml(a.message)}</div>
            </div>
          `).join('');
        }
      } catch (err) {
        list.innerHTML = `<div style="color:#b71540;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    async function handleSendAdminBroadcast(e) {
      e.preventDefault();
      const target = document.getElementById('adminBroadcastTarget').value;
      const title = document.getElementById('adminBroadcastTitle').value.trim();
      const message = document.getElementById('adminBroadcastMessage').value.trim();
      const subBtn = document.getElementById('adminBroadcastSubmitBtn');

      if (!title || !message) return;

      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Broadcasting... ⏳';
      }

      try {
        const res = await API.sendAdminBroadcast({ target, title, message });
        showToast(`Broadcast announcement sent to ${res.recipients_count || 'all'} recipients! 📢`);
        document.getElementById('adminBroadcastTitle').value = '';
        document.getElementById('adminBroadcastMessage').value = '';
      } catch (err) {
        showToast(err.message || 'Could not send broadcast.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Send Announcement 🚀';
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 15. TAB 13: AUDIT TRAIL & ROLE-BASED ACCESS CONTROL (RBAC)
    // ──────────────────────────────────────────────────────────────────────────
    async function loadAdminAuditAndRoles() {
      loadAdminAuditLogs();

      const rbacBox = document.getElementById('adminRbacMatrixBox');
      if (!rbacBox) return;

      try {
        const res = await API.getRolesAndPermissions();
        if (res && res.permissions) {
          const roles = [...new Set(res.permissions.map(p => p.role_name))].map(role_name => ({
            role_name, permissions: res.permissions.filter(p => p.role_name === role_name).map(p => p.permission_key).join(', '),
            assigned_count: (res.admins || []).filter(a => a.admin_role === role_name).length
          }));
          rbacBox.innerHTML = `
            <table style="width:100%; border-collapse:collapse; font-size:0.85rem;">
              <thead>
                <tr style="background:#faf8ef; border-bottom:1.5px solid #222;">
                  <th style="padding:6px 8px; text-align:left;">Role</th>
                  <th style="padding:6px 8px; text-align:left;">Allowed Permissions</th>
                  <th style="padding:6px 8px; text-align:center;">Assigned Admins</th>
                </tr>
              </thead>
              <tbody>
                ${roles.map(r => `
                  <tr style="border-bottom:1px solid #eee;">
                    <td style="padding:6px 8px; font-weight:700;">${escapeHtml(r.role_name)}</td>
                    <td style="padding:6px 8px;"><code style="color:#263238; background:#f5f5f5; padding:2px 6px; border-radius:4px;">${escapeHtml(r.permissions)}</code></td>
                    <td style="padding:6px 8px; text-align:center; font-weight:700;">${Number(r.assigned_count ?? 0)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `;
        }
      } catch (err) {
        rbacBox.innerHTML = `<div style="color:#b71540;">Error: ${escapeHtml(err.message)}</div>`;
      }
    }

    async function loadAdminAuditLogs() {
      const tbody = document.getElementById('adminAuditTableBody');
      if (!tbody) return;
      tbody.innerHTML = '<tr><td colspan="7" style="padding: 24px; text-align: center; color: #777;">Loading audit logs...</td></tr>';

      try {
        const res = await API.getAdminAuditLogs();
        if (res && res.logs) {
          if (res.logs.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="padding: 24px; text-align: center; color: #777;">No audit logs recorded yet.</td></tr>';
            return;
          }

          tbody.innerHTML = res.logs.map(l => {
            const dateStr = new Date(l.created_at).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
            const adminName = l.admin ? l.admin.name : `Admin #${l.admin_id}`;
            const target = `${l.target_type || ''}`;
            const targetId = l.target_id ? `#${l.target_id}` : '-';
            const details = l.reason || (l.metadata_json ? JSON.stringify(l.metadata_json) : '-');

            return `
              <tr style="border-bottom: 1px solid #ddd; font-size: 0.88rem;">
                <td style="padding: 8px 10px; color: #666;">${escapeHtml(dateStr)}</td>
                <td style="padding: 8px 10px; font-weight: 700;">${escapeHtml(adminName)}</td>
                <td style="padding: 8px 10px;"><code style="background:#eee; padding:2px 6px; border-radius:4px;">${escapeHtml(l.action)}</code></td>
                <td style="padding: 8px 10px;">${escapeHtml(target)}</td>
                <td style="padding: 8px 10px;">${escapeHtml(targetId)}</td>
                <td style="padding: 8px 10px; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(details)}">${escapeHtml(details)}</td>
                <td style="padding: 8px 10px; color: #888; font-family: monospace;">${escapeHtml(l.ip_address || '-')}</td>
              </tr>
            `;
          }).join('');
        }
      } catch (err) {
        tbody.innerHTML = `<tr><td colspan="7" style="padding: 24px; text-align: center; color: #b71540;">Error: ${escapeHtml(err.message)}</td></tr>`;
      }
    }

    function openNewAdminModal() {
      const modal = document.getElementById('adminNewAdminModal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeNewAdminModal() {
      const modal = document.getElementById('adminNewAdminModal');
      if (modal) modal.classList.add('hidden');
    }

    async function handleCreateAdminUser(e) {
      e.preventDefault();
      const name = document.getElementById('newAdminName').value.trim();
      const email = document.getElementById('newAdminEmail').value.trim();
      const password = document.getElementById('newAdminPassword').value;
      const admin_role = document.getElementById('newAdminRoleSelect').value;
      const subBtn = document.getElementById('createAdminSubmitBtn');

      if (!name || !email || !password) return;

      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Provisioning... ⏳';
      }

      try {
        await API.createAdminUser({ name, email, password, admin_role });
        showToast(`Administrator account for ${name} provisioned successfully! 🛡️`);
        closeNewAdminModal();
        loadAdminAuditAndRoles();
      } catch (err) {
        showToast(err.message || 'Could not provision admin user.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Provision Account 🛡️';
        }
      }
    }

    // ──────────────────────────────────────────────────────────────────────────
    // 16. TAB 14: PLATFORM SETTINGS
    // ──────────────────────────────────────────────────────────────────────────
    function updateSettingsCommissionPreview() {
      const commInput = document.getElementById('settingCommissionPercent');
      const previewRate = document.getElementById('settingPreviewRate');
      const previewProfit = document.getElementById('settingPreviewProfit');
      const previewOrganizer = document.getElementById('settingPreviewOrganizer');
      if (!commInput || !previewRate || !previewProfit || !previewOrganizer) return;

      const val = parseFloat(commInput.value || 0);
      const rate = isNaN(val) ? 5.0 : Math.max(0, Math.min(val, 50));
      previewRate.textContent = rate.toFixed(1) + '%';

      const grossVal = (typeof window !== "undefined" && window.adminLatestGrossBookingValue !== undefined) ? window.adminLatestGrossBookingValue : 300.0;
      const platformProfit = parseFloat((grossVal * (rate / 100)).toFixed(2));
      const orgNet = Math.max(0, parseFloat((grossVal - platformProfit).toFixed(2)));

      previewProfit.textContent = `₹${platformProfit.toFixed(2)}`;
      previewOrganizer.textContent = `₹${orgNet.toFixed(2)}`;
    }

    async function loadAdminSettings() {
      try {
        const res = await API.getPlatformSettings();
        if (res) {
          const s = res.settings_map || (Array.isArray(res.settings) ? Object.fromEntries(res.settings.map(row => [row.setting_key, row.setting_value])) : res.settings) || {};
          const commInput = document.getElementById('settingCommissionPercent');
          const autoInput = document.getElementById('settingAutoApproveEvents');
          const revInput = document.getElementById('settingReviewPolicy');
          const cancelInput = document.getElementById('settingCancellationHours');
          const rateNotice = document.getElementById('admSettingsCurrentRate');

          if (commInput && s.platform_commission_percent !== undefined) {
            commInput.value = s.platform_commission_percent;
            if (rateNotice) rateNotice.textContent = s.platform_commission_percent;
            const ceRateEl = document.getElementById('createEventCommissionRate');
            if (ceRateEl) ceRateEl.textContent = s.platform_commission_percent + '%';
            if (typeof updateSettingsCommissionPreview === 'function') updateSettingsCommissionPreview();
          }
          if (autoInput && s.auto_approve_events !== undefined) autoInput.value = s.auto_approve_events;
          if (revInput && s.review_moderation_policy !== undefined) revInput.value = s.review_moderation_policy;
          if (cancelInput && (s.cancellation_cutoff_hours !== undefined || s.max_booking_cancellation_hours !== undefined)) {
            cancelInput.value = s.cancellation_cutoff_hours || s.max_booking_cancellation_hours;
          }
        }
      } catch (err) {
        showToast(err.message || 'Could not load platform settings.');
      }
    }

    async function handleSavePlatformSettings(e) {
      if (e && e.preventDefault) e.preventDefault();
      const subBtn = document.getElementById('saveSettingsBtn');
      const commission = document.getElementById('settingCommissionPercent')?.value || '5.0';
      const autoApprove = document.getElementById('settingAutoApproveEvents')?.value || 'true';
      const reviewPolicy = document.getElementById('settingReviewPolicy')?.value || 'verified_attendees_only';
      const cancelHours = document.getElementById('settingCancellationHours')?.value || '24';

      if (subBtn) {
        subBtn.disabled = true;
        subBtn.textContent = 'Saving Settings... ⏳';
      }

      try {
        const payload = {
          platform_commission_percent: commission,
          auto_approve_events: autoApprove,
          review_moderation_policy: reviewPolicy,
          cancellation_cutoff_hours: cancelHours,
          max_booking_cancellation_hours: cancelHours
        };
        await API.updatePlatformSettings(payload);
        showToast(`Platform settings updated! Fee set to ${commission}% 💾`);

        // Real-time DOM updates across all dashboard tabs:
        const rateNotice = document.getElementById('admSettingsCurrentRate');
        if (rateNotice) rateNotice.textContent = commission;
        const commNotice = document.getElementById('admStatCommissionRateNotice');
        if (commNotice) commNotice.textContent = `${commission}% Configured Fee`;
        const finNotice = document.getElementById('admFinCommissionNotice');
        if (finNotice) finNotice.textContent = `${commission}% Meetior Platform Fee`;
        const ceRateEl = document.getElementById('createEventCommissionRate');
        if (ceRateEl) ceRateEl.textContent = commission + '%';
        if (typeof updateSettingsCommissionPreview === 'function') updateSettingsCommissionPreview();
        const commTh = document.getElementById('admEarningsThCommission');
        if (commTh) commTh.textContent = `Platform Fee (${commission}%)`;

        // Refresh overview, earnings, and finance data
        if (typeof loadAdminOverview === 'function') loadAdminOverview();
        if (typeof loadAdminEarnings === 'function') loadAdminEarnings();
        if (typeof loadAdminFinanceReports === 'function') loadAdminFinanceReports();
        loadAdminSettings();
      } catch (err) {
        showToast(err.message || 'Could not save settings.');
      } finally {
        if (subBtn) {
          subBtn.disabled = false;
          subBtn.textContent = 'Save Platform Settings 💾';
        }
      }
    }

    // ============================================================================
    // ADMIN DATA MANAGEMENT (ADD & REMOVE DATA)
    // ============================================================================
    function openAdminCreateUserModal(defaultRole = 'Attendee') {
      const modal = document.getElementById('adminCreateUserModal');
      const roleSelect = document.getElementById('adminNewUserRole');
      const title = document.getElementById('adminCreateUserTitle');
      if (roleSelect) roleSelect.value = defaultRole;
      if (title) title.textContent = `➕ Add New ${defaultRole}`;
      if (modal) modal.classList.remove('hidden');
    }

    function closeAdminCreateUserModal() {
      const modal = document.getElementById('adminCreateUserModal');
      if (modal) modal.classList.add('hidden');
    }

    async function submitAdminCreateUser(event) {
      event.preventDefault();
      const name = document.getElementById('adminNewUserName')?.value?.trim();
      const email = document.getElementById('adminNewUserEmail')?.value?.trim();
      const password = document.getElementById('adminNewUserPassword')?.value;
      const role = document.getElementById('adminNewUserRole')?.value || 'Attendee';
      const city = document.getElementById('adminNewUserCity')?.value?.trim() || 'Ahmedabad';

      if (!name || !email || !password) {
        showToast('Please fill all required fields.');
        return;
      }

      try {
        const res = await API.createAdminUserAccount({ name, email, password, role, city });
        showToast(res.message || 'User created successfully!');
        closeAdminCreateUserModal();
        if (role === 'Organizer') {
          loadAdminOrganizers();
        } else {
          loadAdminAttendees();
        }
      } catch (err) {
        showToast(err.message || 'Failed to create user.');
      }
    }

    async function handleAdminDeleteUser(userId, name) {
      const targetName = name || `User #${userId}`;
      if (!confirm(`Are you sure you want to permanently delete user "${targetName}" (#${userId}) and all their associated registrations, tickets, and bookings?`)) {
        return;
      }

      try {
        const res = await API.deleteAdminUser(userId);
        showToast(res.message || 'User removed successfully.');
        loadAdminAttendees();
        loadAdminOrganizers();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || 'Failed to delete user.');
      }
    }

    function openAdminCreateEventModal() {
      const modal = document.getElementById('adminCreateEventModal');
      if (modal) modal.classList.remove('hidden');
    }

    function closeAdminCreateEventModal() {
      const modal = document.getElementById('adminCreateEventModal');
      if (modal) modal.classList.add('hidden');
    }

    async function submitAdminCreateEvent(event) {
      event.preventDefault();
      const title = document.getElementById('adminNewEventTitle')?.value?.trim();
      const description = document.getElementById('adminNewEventDesc')?.value?.trim();
      const category_id = document.getElementById('adminNewEventCategory')?.value;
      const city = document.getElementById('adminNewEventCity')?.value?.trim() || 'Ahmedabad';
      const venue_name = document.getElementById('adminNewEventVenue')?.value?.trim() || 'City Center';
      const price = parseFloat(document.getElementById('adminNewEventPrice')?.value || 0);
      const capacity = parseInt(document.getElementById('adminNewEventCapacity')?.value || 50);

      if (!title || !description) {
        showToast('Title and description are required.');
        return;
      }

      try {
        const res = await API.createAdminEvent({ title, description, category_id, city, venue_name, price, capacity });
        showToast(res.message || 'Event published successfully!');
        closeAdminCreateEventModal();
        loadAdminEvents();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || 'Failed to create event.');
      }
    }

    async function handleAdminDeleteEvent(eventId, title) {
      const targetTitle = title || `Event #${eventId}`;
      if (!confirm(`Are you sure you want to permanently delete event "${targetTitle}" (#${eventId}) and all its associated tickets and registrations?`)) {
        return;
      }

      try {
        const res = await API.deleteAdminEvent(eventId);
        showToast(res.message || 'Event deleted successfully.');
        loadAdminEvents();
        loadAdminOverview();
      } catch (err) {
        showToast(err.message || 'Failed to delete event.');
      }
    }

    async function handleAdminDeleteCategory(catId, name) {
      const targetName = name || `Category #${catId}`;
      if (!confirm(`Are you sure you want to delete category "${targetName}"?`)) {
        return;
      }

      try {
        const res = await API.deleteCategory(catId);
        showToast(res.message || 'Category deleted.');
        loadAdminCategories();
      } catch (err) {
        showToast(err.message || 'Failed to delete category.');
      }
    }

    async function handleAdminPurgeDemoData() {
      if (!confirm('🧹 Purge all non-canonical demo users, demo organizers, and test events? Canonical baseline accounts and events will be preserved.')) {
        return;
      }

      showToast('⏳ Purging demo users and test data…');
      try {
        const res = await API.cleanAdminDemoData();
        showToast('🎉 ' + (res.message || 'Demo data purged successfully!'));
        loadAdminOverview();
        loadAdminAttendees();
        loadAdminOrganizers();
        loadAdminEvents();
      } catch (err) {
        showToast(err.message || 'Failed to purge demo data.');
      }
    }

    async function handleAdminSeedDemoData() {
      if (!confirm('🌱 Seed fresh authentic public gatherings and events across Indian cities?')) {
        return;
      }

      showToast('⏳ Seeding fresh sample events…');
      try {
        const res = await API.seedAdminDemoData();
        showToast('🎉 ' + (res.message || 'Demo events seeded successfully!'));
        loadAdminOverview();
        loadAdminEvents();
      } catch (err) {
        showToast(err.message || 'Failed to seed demo data.');
      }
    }

    // ============================================================================
    // UPI SCAN & PAY CONTROLLER
    let currentUpiBooking = null;

    async function openUpiModal() {
      if (!pendingPaymentData) return;
      currentUpiBooking = { ...pendingPaymentData };
      const amount = parseFloat(currentUpiBooking.amount || 0).toFixed(2);
      
      const titleEl = document.getElementById('upiModalEventTitle');
      if (titleEl) titleEl.textContent = currentUpiBooking.event_title || 'Event Registration';
      
      const amtEl = document.getElementById('upiModalAmountDisplay');
      if (amtEl) amtEl.textContent = `₹${amount}`;

      const img = document.getElementById('upiQrCodeImage');
      const loader = document.getElementById('upiQrLoadingText');
      
      if (img) img.style.display = 'none';
      if (loader) loader.style.display = 'block';
      
      document.getElementById('upiModal').classList.remove('hidden');

      const upiUri = `upi://pay?pa=meetior.events@okhdfcbank&pn=Meetior%20Events&am=${amount}&cu=INR&tn=${encodeURIComponent(currentUpiBooking.event_title || 'Pass')}`;
      const fallbackUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;

      try {
        const res = await API.getUpiQr(amount, currentUpiBooking.registration_id);
        if (res && res.qr_code && img) {
          img.src = res.qr_code;
        } else if (img) {
          img.src = fallbackUrl;
        }
      } catch (_) {
        if (img) img.src = fallbackUrl;
      } finally {
        if (loader) loader.style.display = 'none';
        if (img) img.style.display = 'block';
      }
    }

    function closeUpiModal() {
      document.getElementById('upiModal').classList.add('hidden');
      currentUpiBooking = null;
    }

    function copyUpiId() {
      const display = document.getElementById('upiIdDisplay');
      const upiId = display ? display.textContent.trim() : 'meetior.events@okhdfcbank';
      navigator.clipboard.writeText(upiId).then(() => {
        showToast('📋 UPI ID copied: ' + upiId);
      }).catch(() => {
        showToast('UPI ID: ' + upiId);
      });
    }

    function toggleCustomUpiBox() {
      const box = document.getElementById('customUpiBox');
      if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
    }

    async function updateCustomUpiQr() {
      const input = document.getElementById('customUpiInput');
      const customId = input ? input.value.trim() : '';
      if (!customId || !customId.includes('@')) {
        showToast('⚠️ Please enter a valid UPI ID (e.g. yourname@okhdfcbank)');
        return;
      }
      const display = document.getElementById('upiIdDisplay');
      if (display) display.textContent = customId;

      if (!currentUpiBooking) return;
      const amount = parseFloat(currentUpiBooking.amount || 0).toFixed(2);
      const img = document.getElementById('upiQrCodeImage');
      const loader = document.getElementById('upiQrLoadingText');
      if (img) img.style.display = 'none';
      if (loader) loader.style.display = 'block';

      try {
        const res = await API.getUpiQr(amount, currentUpiBooking.registration_id, customId);
        if (res && res.qr_code && img) {
          img.src = res.qr_code;
        }
        showToast(`✅ QR Code updated for UPI ID: ${customId}`);
      } catch (_) {
        showToast('Could not regenerate QR code.');
      } finally {
        if (loader) loader.style.display = 'none';
        if (img) img.style.display = 'block';
      }
    }

    async function confirmUpiPaymentSuccess() {
      if (!currentUpiBooking) return;
      const booking = { ...currentUpiBooking };
      const btn = document.getElementById('upiConfirmPaidBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span>⏳</span> Verifying UPI Payment…';
      }

      try {
        const res = await API.payViaDemoWallet({
          registration_id: booking.registration_id,
          payment_mode: 'UPI (GPay/PhonePe)'
        });

        closeUpiModal();
        closePaymentModal();

        openPassModal({
          title: booking.event_title || 'Meetior Event',
          attendee: currentUser?.name || 'Attendee',
          ticket_no: res.ticket_number,
          date: booking.date || '',
          venue: booking.venue || '',
          qr_code: res.qr_code
        });

        loadBookings();
        showToast('🎉 UPI Payment verified! Your Event Pass is ready! 🎟️');
      } catch (err) {
        showToast(err.message || 'UPI Payment verification failed.');
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<span>✅</span> I Have Paid / Verify UPI Payment';
        }
      }
    }

    // GLOBAL ESCAPE KEY MODAL DISMISSER
    window.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        if (typeof closeWalletModal === 'function') closeWalletModal();
        if (typeof closePayPalSandboxModal === 'function') closePayPalSandboxModal();
        if (typeof closePaymentModal === 'function') closePaymentModal();
        if (typeof closePassModal === 'function') closePassModal();
        if (typeof closeCityPickerModal === 'function') closeCityPickerModal();
        if (typeof closeReportModal === 'function') closeReportModal();
      }
    });

    // Ensure wallet default
    if (!localStorage.getItem('meetior_demo_wallet')) {
      localStorage.setItem('meetior_demo_wallet', '5000');
    }

    // BROWSER BACK & FORWARD BUTTON NAVIGATION (HTML5 History API)
    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', function(event) {
        let targetView = 'home';
        if (event.state && event.state.view) {
          targetView = event.state.view;
        } else if (window.location.hash) {
          targetView = window.location.hash.replace('#', '').trim() || 'home';
        }
        if (navigationHistory.length > 0) navigationHistory.pop();
        navigateTo(targetView, false);
      });
    }

    // INITIALIZATION
    // ============================================================================
    (async function initMeetior() {
      const token = getAuthToken();
      if (token) {
        try {
          const res = await API.getMe();
          if (res && res.user) {
            currentUser = res.user;
            updateNavbarUserUI();
          }
        } catch (_) {
          setAuthToken(null);
          currentUser = null;
          updateNavbarUserUI();
          resetUserDataUI();
        }
      } else {
        currentUser = null;
        updateNavbarUserUI();
        resetUserDataUI();
      }

      initThemeSystem();
      initDemoBarState();
      resetLoginForm();
      resetRegisterForm();
      loadHomeEvents();
      renderBrowseCards();
      if (currentUser) loadNotifications();

      // Deep link or hash route check
      const hash = (typeof window !== 'undefined' && window.location.hash) ? window.location.hash.replace('#', '').trim() : '';
      const path = (typeof window !== 'undefined' && window.location.pathname) ? window.location.pathname : '';
      if (hash === 'admin-login' || path === '/admin/login') {
        navigateTo('admin-login', false);
      } else if (hash === 'admin' || path === '/admin/dashboard') {
        if (currentUser && currentUser.role === 'Admin') {
          navigateTo('admin', false);
        } else {
          navigateTo('admin-login', false);
        }
      } else if (hash && ALL_VIEWS.includes(hash)) {
        navigateTo(hash, false);
      } else {
        navigateTo('home', false);
      }
    })();

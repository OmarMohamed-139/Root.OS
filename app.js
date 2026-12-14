const STORAGE_KEY = "root_nursery_dashboard_v4";
const API_KEY_STORAGE = "root_nursery_gemini_api_key";

const I18N = {
    ar: {
        brandName: "Root Nursery",
        brandSub: "بوابة التواصل والمتابعة",
        loginTitle: "مرحباً بعودتك",
        loginSubtitle: "سجّل الدخول لمتابعة تقارير الطالب والواجبات والتواصل المباشر.",
        loginRoleLabel: "الدخول بصفتك",
        loginNameLabel: "الاسم الكامل",
        loginEmailLabel: "البريد الإلكتروني",
        loginPasswordLabel: "كلمة المرور",
        showPass: "إظهار",
        hidePass: "إخفاء",
        signInBtn: "تسجيل الدخول",
        logoutBtn: "تسجيل الخروج",
        toastLoginSuccess: "تم تسجيل الدخول بنجاح",
        toastLogoutSuccess: "تم تسجيل الخروج",
        activeRole: "الدور الحالي",
        roleParent: "ولي الأمر",
        roleTeacher: "المعلمة",
        selectStudent: "الطالب المحدد",
        navOverview: "نظرة عامة",
        navVideos: "الفيديوهات التعليمية",
        navPerformance: "أداء الطالب",
        navNotes: "ملاحظات المعلمة والأهل",
        navHomework: "الواجبات اليومية",
        navAttendance: "الحضور والانصراف",
        navAssistant: "المساعد الصوتي والذكي",
        resetData: "مسح البيانات",
        menu: "القائمة",
        latestNotesTitle: "آخر ملاحظات المعلمة والأهل",
        todayHomeworkTitle: "واجبات اليوم",
        attendanceSummaryTitle: "سجل الحضور الأخير",
        featuredVideosTitle: "فيديو تعليمي مقترح",
        viewAll: "عرض الكل",
        manage: "إدارة",
        openLibrary: "المكتبة",
        playVideo: "تشغيل الدرس",
        pauseVideo: "إيقاف مؤقت",
        markWatched: "تحديد كمكتمل",
        watchedBadge: "مكتمل",
        unwatchedBadge: "لم يكتمل",
        addVideoTitle: "إضافة فيديو تعليمي جديد",
        videoTitleLabel: "عنوان الدرس",
        videoCategoryLabel: "المجال التعليمي",
        videoDurationLabel: "المدة",
        videoUrlLabel: "رابط فيديو اختياري",
        videoSummaryLabel: "ملخص الدرس للأهل",
        saveVideoBtn: "نشر الفيديو",
        videoLibraryTitle: "مكتبة الفيديوهات المعتمدة",
        filterAll: "الكل",
        catPhonics: "الحروف والصوتيات",
        catMath: "الأرقام والمنطق",
        catScience: "العلوم والبيئة",
        catLifeSkills: "المهارات اليومية",
        skillsChartTitle: "مؤشر المهارات الأكاديمية والسلوكية",
        skillsBreakdownTitle: "تفاصيل التقييم",
        updateSkillTitle: "تحديث تقييم مهارة",
        skillLabel: "المهارة",
        scoreLabel: "الدرجة (0 - 100)",
        saveEvaluationBtn: "حفظ التقييم",
        noteTypeLabel: "نوع الملاحظة",
        noteAcademic: "تقدم دراسي",
        noteBehavior: "سلوك وتفاعل",
        noteCare: "رعاية ومتابعة منزلية",
        noteContentLabel: "نص الملاحظة أو الرد",
        notesThreadTitle: "سجل التواصل المباشر",
        composerTeacherTitle: "إرسال ملاحظة من المعلمة للأهل",
        composerParentTitle: "إرسال ملاحظة أو رد من ولي الأمر للمعلمة",
        submitTeacherNote: "إرسال للأهل",
        submitParentNote: "إرسال للمعلمة",
        addHomeworkTitle: "إسناد واجب يومي جديد",
        hwTitleLabel: "عنوان الواجب",
        hwSubjectLabel: "المادة",
        hwDueLabel: "موعد التسليم",
        hwDescLabel: "تعليمات التنفيذ في المنزل",
        saveHomeworkBtn: "إضافة الواجب",
        homeworkListTitle: "قائمة الواجبات اليومية",
        markDoneBtn: "تم الإنجاز",
        markPendingBtn: "قيد التنفيذ",
        doneStatus: "مكتمل",
        pendingStatus: "قيد التنفيذ",
        attendanceFormTitle: "تسجيل حضور أو انصراف",
        dateLabel: "التاريخ",
        statusLabel: "الحالة",
        checkInLabel: "وقت الحضور",
        checkOutLabel: "وقت الانصراف",
        guardianLabel: "المستلم / المرافق",
        saveAttendanceBtn: "حفظ السجل",
        attendanceLogTitle: "سجل الحضور والانصراف",
        statusPresent: "حاضر",
        statusLate: "متأخر",
        statusAbsent: "غائب",
        assistantTitle: "المساعد الصوتي والتحريري",
        assistantSubtitle: "اسأل عن حالة الطالب أو سجّل ملاحظة أو واجباً أو حضوراً بالصوت أو الكتابة",
        startVoice: "تسجيل صوتي",
        stopVoice: "إيقاف التسجيل",
        readAloud: "نطق الرد",
        sendBtn: "إرسال",
        voiceGuideTitle: "أمثلة سريعة للأوامر الصوتية والكتابية",
        voiceGuideDesc: "يمكن للمعلمة وولي الأمر استخدام العبارات التالية لتسجيل البيانات أو الاستفسار فوراً:",
        geminiKeyLabel: "مفتاح Gemini API اختياري لردود ذكية موسعة",
        saveKeyBtn: "حفظ المفتاح",
        clearChatBtn: "مسح المحادثة",
        voiceIdle: "الميكروفون جاهز. اضغط تسجيل صوتي للتحدث أو اكتب سؤالك/أمرتك بالأسفل.",
        voiceListening: "جاري الاستماع الآن... تحدث بوضوح.",
        voiceUnsupported: "المتصفح الحالي لا يدعم التعرف الصوتي المباشر، يمكنك الكتابة أو استخدام زر نطق الرد.",
        chatPlaceholder: "اكتب استفساراً أو أمراً هنا...",
        kpiAttendance: "نسبة الحضور",
        kpiPerformance: "متوسط الأداء",
        kpiHomework: "الواجبات المنجزة",
        kpiVideos: "الدروس المكتملة",
        studentGradeLabel: "المرحلة",
        teacherNameLabel: "المعلمة",
        parentNameLabel: "ولي الأمر",
        toastSaved: "تم حفظ التحديث بنجاح",
        toastReset: "تم مسح البيانات",
        toastKeySaved: "تم حفظ مفتاح API محلياً",
        noItems: "لا توجد بيانات مسجلة حالياً."
    },
    en: {
        brandName: "Root Nursery",
        brandSub: "Parent & Teacher Portal",
        loginTitle: "Welcome Back",
        loginSubtitle: "Sign in to access student updates, homework, and direct communication.",
        loginRoleLabel: "Sign in as",
        loginNameLabel: "Full Name",
        loginEmailLabel: "Email Address",
        loginPasswordLabel: "Password",
        showPass: "Show",
        hidePass: "Hide",
        signInBtn: "Sign In",
        logoutBtn: "Sign Out",
        toastLoginSuccess: "Signed in successfully",
        toastLogoutSuccess: "Signed out",
        activeRole: "Active Role",
        roleParent: "Parent",
        roleTeacher: "Teacher",
        selectStudent: "Selected Student",
        navOverview: "Overview",
        navVideos: "Educational Videos",
        navPerformance: "Student Performance",
        navNotes: "Teacher & Parent Notes",
        navHomework: "Daily Homework",
        navAttendance: "Attendance Log",
        navAssistant: "Voice & AI Assistant",
        resetData: "Clear Data",
        menu: "Menu",
        latestNotesTitle: "Recent Teacher & Parent Notes",
        todayHomeworkTitle: "Today's Homework",
        attendanceSummaryTitle: "Recent Attendance",
        featuredVideosTitle: "Featured Lesson",
        viewAll: "View All",
        manage: "Manage",
        openLibrary: "Library",
        playVideo: "Play Lesson",
        pauseVideo: "Pause",
        markWatched: "Mark Completed",
        watchedBadge: "Completed",
        unwatchedBadge: "In Progress",
        addVideoTitle: "Add Educational Video",
        videoTitleLabel: "Lesson Title",
        videoCategoryLabel: "Learning Domain",
        videoDurationLabel: "Duration",
        videoUrlLabel: "Optional Video URL",
        videoSummaryLabel: "Summary for Parents",
        saveVideoBtn: "Publish Video",
        videoLibraryTitle: "Approved Video Library",
        filterAll: "All",
        catPhonics: "Letters & Phonics",
        catMath: "Numbers & Logic",
        catScience: "Science & Nature",
        catLifeSkills: "Daily Life Skills",
        skillsChartTitle: "Academic & Behavioral Skill Index",
        skillsBreakdownTitle: "Evaluation Breakdown",
        updateSkillTitle: "Update Skill Score",
        skillLabel: "Skill",
        scoreLabel: "Score (0 - 100)",
        saveEvaluationBtn: "Save Evaluation",
        noteTypeLabel: "Note Category",
        noteAcademic: "Academic Progress",
        noteBehavior: "Behavior & Engagement",
        noteCare: "Home Care & Follow-up",
        noteContentLabel: "Note or Reply Message",
        notesThreadTitle: "Direct Communication Log",
        composerTeacherTitle: "Send Teacher Note to Parent",
        composerParentTitle: "Send Parent Note or Reply to Teacher",
        submitTeacherNote: "Send to Parent",
        submitParentNote: "Send to Teacher",
        addHomeworkTitle: "Assign Daily Homework",
        hwTitleLabel: "Assignment Title",
        hwSubjectLabel: "Subject",
        hwDueLabel: "Due Date",
        hwDescLabel: "Home Practice Instructions",
        saveHomeworkBtn: "Add Homework",
        homeworkListTitle: "Daily Homework List",
        markDoneBtn: "Mark Completed",
        markPendingBtn: "Mark Pending",
        doneStatus: "Completed",
        pendingStatus: "Pending",
        attendanceFormTitle: "Record Attendance",
        dateLabel: "Date",
        statusLabel: "Status",
        checkInLabel: "Check-In",
        checkOutLabel: "Check-Out",
        guardianLabel: "Picked Up By",
        saveAttendanceBtn: "Save Record",
        attendanceLogTitle: "Attendance & Pick-Up Log",
        statusPresent: "Present",
        statusLate: "Late",
        statusAbsent: "Absent",
        assistantTitle: "Voice & Smart Assistant",
        assistantSubtitle: "Ask about student status or log a note, homework, or attendance by voice or text",
        startVoice: "Voice Input",
        stopVoice: "Stop Recording",
        readAloud: "Read Reply",
        sendBtn: "Send",
        voiceGuideTitle: "Quick Voice & Text Command Examples",
        voiceGuideDesc: "Use these command patterns to log records or check student updates:",
        geminiKeyLabel: "Optional Gemini API Key for extended AI responses",
        saveKeyBtn: "Save Key",
        clearChatBtn: "Clear Chat",
        voiceIdle: "Microphone ready. Click Voice Input to speak or type below.",
        voiceListening: "Listening now... Speak clearly.",
        voiceUnsupported: "Speech recognition is not supported in this browser; type below or use Read Reply.",
        chatPlaceholder: "Type a question or command...",
        kpiAttendance: "Attendance Rate",
        kpiPerformance: "Average Score",
        kpiHomework: "Completed Homework",
        kpiVideos: "Completed Lessons",
        studentGradeLabel: "Class",
        teacherNameLabel: "Teacher",
        parentNameLabel: "Parent",
        toastSaved: "Changes saved successfully",
        toastReset: "Data cleared",
        toastKeySaved: "API key saved locally",
        noItems: "No records available yet."
    }
};

function createInitialData() {
    return {
        isAuthenticated: false,
        userName: "",
        userEmail: "",
        lang: "en",
        role: "parent",
        activeSection: "overview",
        activeStudentId: "",
        videoFilter: "all",
        noteFilter: "all",
        activeVideoId: "",
        students: [],
        videos: []
    };
}

let state = loadState();
let selectedLoginRole = state.role || "parent";
let isPlayingVideo = false;
let videoTimer = null;
let videoProgress = 0;
let recognition = null;
let isRecording = false;

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createInitialData();
        const parsed = JSON.parse(raw);
        return {
            ...createInitialData(),
            ...parsed,
            students: Array.isArray(parsed.students) ? parsed.students : [],
            videos: Array.isArray(parsed.videos) ? parsed.videos : []
        };
    } catch {
        return createInitialData();
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function getStudent() {
    if (!state.students.length) return null;
    return state.students.find((s) => s.id === state.activeStudentId) || state.students[0];
}

function getLocalized(item, fieldBase) {
    if (!item) return "";
    return state.lang === "en"
        ? item[`${fieldBase}En`] || item[`${fieldBase}Ar`] || ""
        : item[`${fieldBase}Ar`] || item[`${fieldBase}En`] || "";
}

function showToast(message) {
    const box = document.getElementById("toastBox");
    box.textContent = message;
    box.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => box.classList.remove("show"), 2600);
}

function updateAuthView() {
    const loginScreen = document.getElementById("loginScreen");
    const appShell = document.getElementById("appShell");

    if (state.isAuthenticated) {
        loginScreen.classList.add("hidden");
        appShell.classList.remove("hidden");
        renderAll();
    } else {
        appShell.classList.add("hidden");
        loginScreen.classList.remove("hidden");
        applyDirectionAndLang();
        syncLoginRoleButtons();
    }
}

function syncLoginRoleButtons() {
    document.querySelectorAll("[data-login-role]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.loginRole === selectedLoginRole);
    });
}

function applyDirectionAndLang() {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";

    const nextLangText = state.lang === "ar" ? "English" : "العربية";
    document.getElementById("langToggleBtn").textContent = nextLangText;
    const loginLangBtn = document.getElementById("loginLangToggleBtn");
    if (loginLangBtn) loginLangBtn.textContent = nextLangText;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = t(key);
    });

    const passInput = document.getElementById("loginPasswordInput");
    const passBtn = document.getElementById("togglePassBtn");
    if (passInput && passBtn) {
        passBtn.textContent = passInput.type === "password" ? t("showPass") : t("hidePass");
    }

    document.getElementById("chatInput").placeholder = t("chatPlaceholder");
}

function applyRoleState() {
    document.body.classList.toggle("role-parent", state.role === "parent");
    document.body.classList.toggle("role-teacher", state.role === "teacher");

    document.getElementById("roleParentBtn").classList.toggle("active", state.role === "parent");
    document.getElementById("roleTeacherBtn").classList.toggle("active", state.role === "teacher");

    const badge = document.getElementById("roleBadge");
    badge.textContent = state.role === "teacher" ? t("roleTeacher") : t("roleParent");

    const userBadge = document.getElementById("userDisplayBadge");
    if (userBadge) {
        userBadge.textContent = state.userName || state.userEmail || "";
        userBadge.classList.toggle("hidden", !userBadge.textContent);
    }

    const expandTargets = ["homeworkListCard", "attendanceTableCard"];
    expandTargets.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle("expanded", state.role === "parent");
    });

    document.getElementById("noteComposerTitle").textContent =
        state.role === "teacher" ? t("composerTeacherTitle") : t("composerParentTitle");
    document.getElementById("noteSubmitBtn").textContent =
        state.role === "teacher" ? t("submitTeacherNote") : t("submitParentNote");
}

function switchSection(sectionId) {
    state.activeSection = sectionId;
    saveState();

    document.querySelectorAll(".nav-item").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.section === sectionId);
    });

    document.querySelectorAll(".panel").forEach((panel) => {
        panel.classList.toggle("active", panel.id === `section-${sectionId}`);
    });

    const navMap = {
        overview: "navOverview",
        videos: "navVideos",
        performance: "navPerformance",
        notes: "navNotes",
        homework: "navHomework",
        attendance: "navAttendance",
        assistant: "navAssistant"
    };
    document.getElementById("pageTitle").textContent = t(navMap[sectionId] || "navOverview");
    document.getElementById("sidebar").classList.remove("open");

    if (sectionId === "performance") {
        drawSkillsChart();
    }
}

function renderStudentSelector() {
    const select = document.getElementById("studentSelect");
    const student = getStudent();

    if (!state.students.length || !student) {
        select.innerHTML = `<option value="">${t("noItems")}</option>`;
        document.getElementById("pageSubtitle").textContent = t("noItems");
        document.getElementById("studentMetaBox").innerHTML = `<div>${t("noItems")}</div>`;
        return;
    }

    select.innerHTML = state.students
        .map((st) => `<option value="${st.id}" ${st.id === student.id ? "selected" : ""}>${getLocalized(st, "name")}</option>`)
        .join("");

    document.getElementById("pageSubtitle").textContent =
        `${getLocalized(student, "name")} — ${getLocalized(student, "class")} | ${t("teacherNameLabel")}: ${getLocalized(student, "teacher")}`;

    document.getElementById("studentMetaBox").innerHTML = `
    <div><strong>${t("studentGradeLabel")}:</strong> ${getLocalized(student, "class")}</div>
    <div><strong>${t("teacherNameLabel")}:</strong> ${getLocalized(student, "teacher")}</div>
    <div><strong>${t("parentNameLabel")}:</strong> ${getLocalized(student, "parent")}</div>
  `;
}

function getAttendanceRate(student) {
    if (!student || !Array.isArray(student.attendance) || !student.attendance.length) return 0;
    const presentCount = student.attendance.filter((r) => r.status === "present" || r.status === "late").length;
    return Math.round((presentCount / student.attendance.length) * 100);
}

function getAverageScore(student) {
    if (!student || !Array.isArray(student.skills) || !student.skills.length) return 0;
    const sum = student.skills.reduce((acc, s) => acc + Number(s.score || 0), 0);
    return Math.round(sum / student.skills.length);
}

function renderOverview() {
    const student = getStudent();
    const notes = student && Array.isArray(student.notes) ? student.notes : [];
    const homework = student && Array.isArray(student.homework) ? student.homework : [];
    const attendance = student && Array.isArray(student.attendance) ? student.attendance : [];
    const watchedVideoIds = student && Array.isArray(student.watchedVideoIds) ? student.watchedVideoIds : [];
    const skills = student && Array.isArray(student.skills) ? student.skills : [];

    const attRate = getAttendanceRate(student);
    const avgScore = getAverageScore(student);
    const doneHw = homework.filter((h) => h.completed).length;
    const totalHw = homework.length;
    const watchedCount = watchedVideoIds.length;
    const totalVideos = state.videos.length;

    document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiAttendance")}</div>
      <div class="kpi-value">${attRate}%</div>
      <div class="kpi-hint">${attendance.length} ${state.lang === "ar" ? "أيام مسجلة" : "logged days"}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiPerformance")}</div>
      <div class="kpi-value">${avgScore}%</div>
      <div class="kpi-hint">${skills.length} ${state.lang === "ar" ? "محاور تقييم" : "skill domains"}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiHomework")}</div>
      <div class="kpi-value">${doneHw}/${totalHw}</div>
      <div class="kpi-hint">${state.lang === "ar" ? "متابعة منزلية" : "home assignments"}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">${t("kpiVideos")}</div>
      <div class="kpi-value">${watchedCount}/${totalVideos}</div>
      <div class="kpi-hint">${state.lang === "ar" ? "دروس مرئية" : "learning clips"}</div>
    </div>
  `;

    const notesBox = document.getElementById("overviewNotesList");
    const recentNotes = notes.slice(-2).reverse();
    notesBox.innerHTML = recentNotes.length
        ? recentNotes
            .map(
                (n) => `
        <div class="list-item">
          <div class="list-item-top">
            <span class="list-item-title">${n.authorRole === "teacher" ? t("roleTeacher") : t("roleParent")}</span>
            <span class="list-item-meta">${n.date || ""}</span>
          </div>
          <p class="list-item-body">${getLocalized(n, "text")}</p>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    const hwBox = document.getElementById("overviewHomeworkList");
    hwBox.innerHTML = homework.length
        ? homework
            .slice(0, 3)
            .map(
                (h) => `
        <div class="list-item">
          <div class="list-item-top">
            <span class="list-item-title">${getLocalized(h, "title")}</span>
            <span class="status-tag ${h.completed ? "status-done" : "status-pending"}">${h.completed ? t("doneStatus") : t("pendingStatus")}</span>
          </div>
          <div class="list-item-meta">${getLocalized(h, "subject")} — ${h.dueDate || ""}</div>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    const attBox = document.getElementById("overviewAttendanceList");
    attBox.innerHTML = attendance.length
        ? attendance
            .slice(0, 3)
            .map(
                (r) => `
        <div class="list-item">
          <div class="list-item-top">
            <span class="list-item-title">${r.date || ""}</span>
            <span class="status-tag status-${r.status}">${statusLabel(r.status)}</span>
          </div>
          <div class="list-item-meta">${t("checkInLabel")}: ${r.checkIn || "--"} | ${t("checkOutLabel")}: ${r.checkOut || "--"}</div>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    const featured = state.videos.find((v) => v.id === state.activeVideoId) || state.videos[0] || null;
    document.getElementById("overviewFeaturedVideo").innerHTML = featured
        ? `
    <div class="list-item">
      <div class="list-item-top">
        <span class="list-item-title">${getLocalized(featured, "title")}</span>
        <span class="tag-pill">${categoryLabel(featured.category)}</span>
      </div>
      <p class="list-item-body">${getLocalized(featured, "summary")}</p>
      <div class="list-item-actions">
        <button type="button" class="primary-btn" id="jumpWatchBtn">${t("playVideo")}</button>
      </div>
    </div>`
        : `<p class="card-note">${t("noItems")}</p>`;

    const jumpWatchBtn = document.getElementById("jumpWatchBtn");
    if (jumpWatchBtn && featured) {
        jumpWatchBtn.addEventListener("click", () => {
            switchSection("videos");
            startVideoPlayback(featured.id);
        });
    }
}

function categoryLabel(cat) {
    const map = {
        phonics: "catPhonics",
        math: "catMath",
        science: "catScience",
        lifeSkills: "catLifeSkills"
    };
    return t(map[cat] || "catPhonics");
}

function statusLabel(status) {
    if (status === "late") return t("statusLate");
    if (status === "absent") return t("statusAbsent");
    return t("statusPresent");
}

function renderVideos() {
    const student = getStudent();
    const watchedVideoIds = student && Array.isArray(student.watchedVideoIds) ? student.watchedVideoIds : [];
    const activeVid = state.videos.find((v) => v.id === state.activeVideoId) || state.videos[0] || null;

    document.querySelectorAll("#videoFilterGroup .chip-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === state.videoFilter);
    });

    if (!activeVid) {
        document.getElementById("activeVideoTitle").textContent = t("navVideos");
        document.getElementById("activeVideoCategory").textContent = "";
        document.getElementById("playerHeading").textContent = t("noItems");
        document.getElementById("playerDesc").textContent = "";
        document.getElementById("activeVideoSummary").textContent = "";
        document.getElementById("playerStatusText").textContent = "";
        document.getElementById("videoProgressFill").style.width = "0%";
        document.getElementById("videoGrid").innerHTML = `<p class="card-note">${t("noItems")}</p>`;
        return;
    }

    const isWatched = watchedVideoIds.includes(activeVid.id);
    document.getElementById("activeVideoTitle").textContent = getLocalized(activeVid, "title");
    document.getElementById("activeVideoCategory").textContent = categoryLabel(activeVid.category);
    document.getElementById("playerHeading").textContent = getLocalized(activeVid, "title");
    document.getElementById("playerDesc").textContent = getLocalized(activeVid, "summary");
    document.getElementById("activeVideoSummary").textContent =
        `${t("videoDurationLabel")}: ${activeVid.duration || "--"} — ${isWatched ? t("watchedBadge") : t("unwatchedBadge")}`;
    document.getElementById("playerStatusText").textContent = isPlayingVideo
        ? `${t("pauseVideo")} (${activeVid.duration || "--"})`
        : `${categoryLabel(activeVid.category)} • ${activeVid.duration || "--"}`;
    document.getElementById("togglePlayBtn").textContent = isPlayingVideo ? t("pauseVideo") : t("playVideo");
    document.getElementById("videoProgressFill").style.width = `${videoProgress}%`;

    const list =
        state.videoFilter === "all" ? state.videos : state.videos.filter((v) => v.category === state.videoFilter);

    document.getElementById("videoGrid").innerHTML = list.length
        ? list
            .map((vid) => {
                const done = watchedVideoIds.includes(vid.id);
                return `
        <div class="video-card">
          <div>
            <div class="video-card-top">
              <span>${categoryLabel(vid.category)}</span>
              <span>${vid.duration || "--"}</span>
            </div>
            <h3 class="video-card-title">${getLocalized(vid, "title")}</h3>
            <p class="list-item-body">${getLocalized(vid, "summary")}</p>
          </div>
          <div class="list-item-actions">
            <button type="button" class="primary-btn" data-select-video="${vid.id}">${t("playVideo")}</button>
            <span class="status-tag ${done ? "status-done" : "status-pending"}">${done ? t("watchedBadge") : t("unwatchedBadge")}</span>
          </div>
        </div>`;
            })
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    document.querySelectorAll("[data-select-video]").forEach((btn) => {
        btn.addEventListener("click", () => startVideoPlayback(btn.dataset.selectVideo));
    });
}

function startVideoPlayback(videoId) {
    if (!videoId) return;
    state.activeVideoId = videoId;
    isPlayingVideo = true;
    videoProgress = Math.max(videoProgress, 15);
    clearInterval(videoTimer);
    videoTimer = setInterval(() => {
        if (!isPlayingVideo) return;
        videoProgress += 5;
        if (videoProgress >= 100) {
            videoProgress = 100;
            isPlayingVideo = false;
            clearInterval(videoTimer);
            markCurrentVideoWatched(true);
        }
        renderVideos();
    }, 900);
    saveState();
    renderVideos();
}

function markCurrentVideoWatched(silent = false) {
    const student = getStudent();
    if (!student || !state.activeVideoId) return;
    if (!Array.isArray(student.watchedVideoIds)) student.watchedVideoIds = [];
    if (!student.watchedVideoIds.includes(state.activeVideoId)) {
        student.watchedVideoIds.push(state.activeVideoId);
        saveState();
        renderOverview();
    }
    renderVideos();
    if (!silent) showToast(t("toastSaved"));
}

function renderPerformance() {
    const student = getStudent();
    const skills = student && Array.isArray(student.skills) ? student.skills : [];
    const avg = getAverageScore(student);
    document.getElementById("overallScoreBadge").textContent = `${avg}%`;

    const select = document.getElementById("skillSelect");
    if (!skills.length) {
        select.innerHTML = `<option value="">${t("noItems")}</option>`;
        document.getElementById("skillScoreInput").value = "";
        document.getElementById("skillsBreakdownList").innerHTML = `<p class="card-note">${t("noItems")}</p>`;
        drawSkillsChart();
        return;
    }

    select.innerHTML = skills
        .map((sk) => `<option value="${sk.id}">${getLocalized(sk, "label")}</option>`)
        .join("");

    const currentSkill = skills.find((s) => s.id === select.value) || skills[0];
    if (currentSkill) {
        document.getElementById("skillScoreInput").value = currentSkill.score;
    }

    document.getElementById("skillsBreakdownList").innerHTML = skills
        .map(
            (sk) => `
      <div class="skill-row">
        <div class="skill-row-head">
          <span>${getLocalized(sk, "label")}</span>
          <span>${sk.score}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-bar-fill" style="width:${Math.min(100, Math.max(0, sk.score))}%"></div>
        </div>
      </div>`
        )
        .join("");

    drawSkillsChart();
}

function drawSkillsChart() {
    const canvas = document.getElementById("skillsCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const student = getStudent();
    const skills = student && Array.isArray(student.skills) ? student.skills : [];

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!skills.length) {
        ctx.fillStyle = "#64748b";
        ctx.font = "13px Plus Jakarta Sans, sans-serif";
        ctx.fillText(t("noItems"), 24, 40);
        return;
    }

    const padLeft = 52;
    const padRight = 24;
    const padTop = 28;
    const padBottom = 64;
    const chartW = w - padLeft - padRight;
    const chartH = h - padTop - padBottom;

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.font = "12px Plus Jakarta Sans, sans-serif";
    ctx.fillStyle = "#475569";

    for (let val = 0; val <= 100; val += 25) {
        const y = padTop + chartH - (val / 100) * chartH;
        ctx.beginPath();
        ctx.moveTo(padLeft, y);
        ctx.lineTo(w - padRight, y);
        ctx.stroke();
        ctx.fillText(`${val}%`, 10, y + 4);
    }

    const slotW = chartW / Math.max(1, skills.length);
    const barW = Math.min(44, slotW * 0.48);

    skills.forEach((sk, idx) => {
        const barH = (sk.score / 100) * chartH;
        const x = padLeft + idx * slotW + (slotW - barW) / 2;
        const y = padTop + chartH - barH;

        ctx.fillStyle = "#0b1f3a";
        ctx.fillRect(x, y, barW, barH);

        ctx.fillStyle = "#0b1f3a";
        ctx.font = "bold 12px Plus Jakarta Sans, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${sk.score}%`, x + barW / 2, y - 6);

        ctx.fillStyle = "#334155";
        ctx.font = "11px Plus Jakarta Sans, sans-serif";
        const label = getLocalized(sk, "label");
        ctx.fillText(label.slice(0, 14), x + barW / 2, h - 26);
    });
    ctx.textAlign = "start";
}

function renderNotes() {
    const student = getStudent();
    const notes = student && Array.isArray(student.notes) ? student.notes : [];

    document.querySelectorAll("#noteFilterGroup .chip-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === state.noteFilter);
    });

    const items =
        state.noteFilter === "all"
            ? notes
            : notes.filter((n) => n.authorRole === state.noteFilter);

    const container = document.getElementById("notesThreadList");
    container.innerHTML = items.length
        ? [...items]
            .reverse()
            .map(
                (n) => `
        <div class="list-item">
          <div class="list-item-top">
            <span class="list-item-title">${n.authorRole === "teacher" ? t("roleTeacher") : t("roleParent")}</span>
            <span class="list-item-meta">${n.date || ""}</span>
          </div>
          <p class="list-item-body">${getLocalized(n, "text")}</p>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;
}

function renderHomework() {
    const student = getStudent();
    const homework = student && Array.isArray(student.homework) ? student.homework : [];
    const doneCount = homework.filter((h) => h.completed).length;
    document.getElementById("homeworkCountPill").textContent = `${doneCount} / ${homework.length}`;

    const listEl = document.getElementById("homeworkList");
    listEl.innerHTML = homework.length
        ? homework
            .map(
                (h) => `
        <div class="list-item">
          <div class="list-item-top">
            <span class="list-item-title">${getLocalized(h, "title")}</span>
            <span class="status-tag ${h.completed ? "status-done" : "status-pending"}">${h.completed ? t("doneStatus") : t("pendingStatus")}</span>
          </div>
          <div class="list-item-meta">${getLocalized(h, "subject")} | ${t("hwDueLabel")}: ${h.dueDate || ""}</div>
          <p class="list-item-body" style="margin-top:6px;">${getLocalized(h, "desc")}</p>
          <div class="list-item-actions">
            <button type="button" class="secondary-btn" data-toggle-hw="${h.id}">
              ${h.completed ? t("markPendingBtn") : t("markDoneBtn")}
            </button>
          </div>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    listEl.querySelectorAll("[data-toggle-hw]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = homework.find((item) => item.id === btn.dataset.toggleHw);
            if (!target) return;
            target.completed = !target.completed;
            saveState();
            renderHomework();
            renderOverview();
            showToast(t("toastSaved"));
        });
    });
}

function renderAttendance() {
    const student = getStudent();
    const attendance = student && Array.isArray(student.attendance) ? student.attendance : [];
    document.getElementById("attendanceRatePill").textContent = `${getAttendanceRate(student)}%`;

    const tbody = document.getElementById("attendanceTableBody");
    tbody.innerHTML = attendance.length
        ? attendance
            .map(
                (r) => `
        <tr>
          <td>${r.date || "--"}</td>
          <td><span class="status-tag status-${r.status}">${statusLabel(r.status)}</span></td>
          <td>${r.checkIn || "--"}</td>
          <td>${r.checkOut || "--"}</td>
          <td>${getLocalized(r, "guardian") || "--"}</td>
        </tr>`
            )
            .join("")
        : `<tr><td colspan="5">${t("noItems")}</td></tr>`;
}

function renderAssistant() {
    const student = getStudent();
    const chat = student && Array.isArray(student.chat) ? student.chat : [];
    document.getElementById("voiceStatusBar").textContent = isRecording ? t("voiceListening") : t("voiceIdle");

    const examples =
        state.lang === "ar"
            ? [
                "ما هو معدل حضور ومستوى أداء الطالب؟",
                "سجل ملاحظة عن مشاركة الطالب اليوم",
                "أضف واجب قراءة قصة قصيرة",
                "سجل حضور الطالب اليوم"
            ]
            : [
                "What is the student's attendance rate and average score?",
                "Log note about student participation today",
                "Add homework to read a short story",
                "Log attendance today"
            ];

    const exContainer = document.getElementById("promptExamplesList");
    exContainer.innerHTML = examples
        .map((ex) => `<button type="button" class="prompt-chip" data-sample-prompt="${escapeAttr(ex)}">${ex}</button>`)
        .join("");

    exContainer.querySelectorAll("[data-sample-prompt]").forEach((btn) => {
        btn.addEventListener("click", () => handleAssistantMessage(btn.dataset.samplePrompt));
    });

    const savedKey = localStorage.getItem(API_KEY_STORAGE) || "";
    document.getElementById("geminiKeyInput").value = savedKey;

    const logEl = document.getElementById("chatLog");
    logEl.innerHTML = chat.length
        ? chat
            .map((m) => {
                const senderLabel =
                    m.sender === "user"
                        ? state.role === "teacher"
                            ? t("roleTeacher")
                            : t("roleParent")
                        : "Root Assistant";
                const text = state.lang === "en" ? m.textEn || m.textAr : m.textAr || m.textEn;
                return `
        <div class="chat-msg ${m.sender === "user" ? "user" : "bot"}">
          <div class="chat-msg-meta">${senderLabel}</div>
          <div>${text}</div>
        </div>`;
            })
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;
    logEl.scrollTop = logEl.scrollHeight;
}

function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
}

function processLocalAssistantCommand(rawText) {
    const student = getStudent();
    if (!student) {
        return {
            ar: "لا يوجد طالب محدد حالياً.",
            en: "No student is currently selected."
        };
    }

    student.notes = Array.isArray(student.notes) ? student.notes : [];
    student.homework = Array.isArray(student.homework) ? student.homework : [];
    student.attendance = Array.isArray(student.attendance) ? student.attendance : [];

    const lower = rawText.toLowerCase();
    const todayStr = new Date().toISOString().slice(0, 10);
    const studentLabelAr = student.nameAr || student.nameEn || "";
    const studentLabelEn = student.nameEn || student.nameAr || "";

    if (
        rawText.includes("سجل ملاحظة") ||
        rawText.includes("ملاحظة") ||
        lower.includes("log note") ||
        lower.includes("add note")
    ) {
        const cleaned =
            rawText
                .replace(/سجل ملاحظة\s*(أن|بأن)?/i, "")
                .replace(/log note\s*(that)?/i, "")
                .trim() || rawText;

        student.notes.push({
            id: `n_${Date.now()}`,
            authorRole: state.role,
            authorNameAr: state.role === "teacher" ? student.teacherAr || "" : student.parentAr || "",
            authorNameEn: state.role === "teacher" ? student.teacherEn || "" : student.parentEn || "",
            category: "behavior",
            date: todayStr,
            textAr: cleaned,
            textEn: cleaned
        });
        saveState();
        renderNotes();
        renderOverview();
        return {
            ar: `تم تسجيل الملاحظة: "${cleaned}"`,
            en: `Logged note: "${cleaned}"`
        };
    }

    if (
        rawText.includes("أضف واجب") ||
        rawText.includes("واجب") ||
        lower.includes("add homework") ||
        lower.includes("homework")
    ) {
        const titlePart =
            rawText
                .replace(/أضف واجب/i, "")
                .replace(/add homework/i, "")
                .trim() || (state.lang === "ar" ? "واجب يومي" : "Daily Homework");

        student.homework.unshift({
            id: `h_${Date.now()}`,
            titleAr: titlePart,
            titleEn: titlePart,
            subjectAr: "",
            subjectEn: "",
            dueDate: todayStr,
            descAr: titlePart,
            descEn: titlePart,
            completed: false
        });
        saveState();
        renderHomework();
        renderOverview();
        return {
            ar: `تمت إضافة الواجب: "${titlePart}"`,
            en: `Added homework: "${titlePart}"`
        };
    }

    if (
        rawText.includes("حضور") ||
        rawText.includes("انصراف") ||
        lower.includes("attendance") ||
        lower.includes("check in")
    ) {
        const timeMatch = rawText.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/);
        const checkInTime = timeMatch ? timeMatch[0] : "";
        student.attendance.unshift({
            date: todayStr,
            status: "present",
            checkIn: checkInTime,
            checkOut: "",
            guardianAr: student.parentAr || "",
            guardianEn: student.parentEn || ""
        });
        saveState();
        renderAttendance();
        renderOverview();
        return {
            ar: `تم تسجيل الحضور بتاريخ ${todayStr}${checkInTime ? ` الساعة ${checkInTime}` : ""}.`,
            en: `Recorded attendance on ${todayStr}${checkInTime ? ` at ${checkInTime}` : ""}.`
        };
    }

    const rate = getAttendanceRate(student);
    const avg = getAverageScore(student);
    const pendingHw = student.homework.filter((h) => !h.completed).length;

    return {
        ar: `ملخص ${studentLabelAr}: نسبة الحضور ${rate}%، متوسط الأداء ${avg}%، والواجبات قيد التنفيذ ${pendingHw}.`,
        en: `Summary for ${studentLabelEn}: Attendance is ${rate}%, average score is ${avg}%, and ${pendingHw} homework items are pending.`
    };
}

async function handleAssistantMessage(text) {
    const cleanText = String(text || "").trim();
    if (!cleanText) return;

    const student = getStudent();
    if (student) {
        student.chat = Array.isArray(student.chat) ? student.chat : [];
        student.chat.push({
            id: `m_${Date.now()}_u`,
            sender: "user",
            textAr: cleanText,
            textEn: cleanText
        });
        saveState();
        renderAssistant();
    }

    const localReply = processLocalAssistantCommand(cleanText);
    let finalReplyText = state.lang === "en" ? localReply.en : localReply.ar;

    const apiKey = localStorage.getItem(API_KEY_STORAGE) || "";
    if (apiKey) {
        try {
            const contextPayload = student
                ? {
                    student: student.nameEn || student.nameAr || "",
                    attendanceRate: getAttendanceRate(student),
                    averageScore: getAverageScore(student),
                    notesCount: (student.notes || []).length,
                    homeworkCount: (student.homework || []).length,
                    localUpdateSummary: localReply.en
                }
                : { localUpdateSummary: localReply.en };

            const res = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [
                            {
                                parts: [
                                    {
                                        text: `You are a concise, professional nursery assistant for Root Nursery. Respond in ${state.lang === "ar" ? "Arabic" : "English"}. Context: ${JSON.stringify(contextPayload)}. User message: ${cleanText}`
                                    }
                                ]
                            }
                        ]
                    })
                }
            );
            if (res.ok) {
                const json = await res.json();
                const candidate = json?.candidates?.[0]?.content?.parts?.[0]?.text;
                if (candidate) finalReplyText = candidate.trim();
            }
        } catch {
            // Keep local reply when offline
        }
    }

    if (student) {
        student.chat.push({
            id: `m_${Date.now()}_b`,
            sender: "bot",
            textAr: finalReplyText,
            textEn: finalReplyText
        });
        saveState();
        renderAssistant();
    }

    speakText(finalReplyText);
}

function speakText(text) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = state.lang === "ar" ? "ar-EG" : "en-US";
    window.speechSynthesis.speak(utter);
}

function setupVoiceRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceBtn = document.getElementById("voiceRecordBtn");

    if (!SpeechRec) {
        voiceBtn.addEventListener("click", () => {
            document.getElementById("voiceStatusBar").textContent = t("voiceUnsupported");
        });
        return;
    }

    recognition = new SpeechRec();
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById("chatInput").value = transcript;
        handleAssistantMessage(transcript);
    };

    recognition.onend = () => {
        isRecording = false;
        voiceBtn.classList.remove("recording");
        voiceBtn.textContent = t("startVoice");
        document.getElementById("voiceStatusBar").textContent = t("voiceIdle");
    };

    recognition.onerror = () => {
        isRecording = false;
        voiceBtn.classList.remove("recording");
        voiceBtn.textContent = t("startVoice");
        document.getElementById("voiceStatusBar").textContent = t("voiceIdle");
    };

    voiceBtn.addEventListener("click", () => {
        if (isRecording) {
            recognition.stop();
            return;
        }
        recognition.lang = state.lang === "ar" ? "ar-EG" : "en-US";
        isRecording = true;
        voiceBtn.classList.add("recording");
        voiceBtn.textContent = t("stopVoice");
        document.getElementById("voiceStatusBar").textContent = t("voiceListening");
        recognition.start();
    });
}

function bindEvents() {
    // Login events
    document.querySelectorAll("[data-login-role]").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedLoginRole = btn.dataset.loginRole;
            syncLoginRoleButtons();
        });
    });

    document.getElementById("loginLangToggleBtn").addEventListener("click", () => {
        state.lang = state.lang === "ar" ? "en" : "ar";
        saveState();
        applyDirectionAndLang();
    });

    document.getElementById("togglePassBtn").addEventListener("click", () => {
        const input = document.getElementById("loginPasswordInput");
        input.type = input.type === "password" ? "text" : "password";
        document.getElementById("togglePassBtn").textContent =
            input.type === "password" ? t("showPass") : t("hidePass");
    });

    document.getElementById("loginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("loginNameInput").value.trim();
        const email = document.getElementById("loginEmailInput").value.trim();
        const password = document.getElementById("loginPasswordInput").value.trim();
        if (!name || !email || !password) return;

        state.isAuthenticated = true;
        state.userName = name;
        state.userEmail = email;
        state.role = selectedLoginRole;
        saveState();

        e.target.reset();
        updateAuthView();
        showToast(t("toastLoginSuccess"));
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
        state.isAuthenticated = false;
        isPlayingVideo = false;
        clearInterval(videoTimer);
        saveState();
        updateAuthView();
        showToast(t("toastLogoutSuccess"));
    });

    // Dashboard events
    document.getElementById("langToggleBtn").addEventListener("click", () => {
        state.lang = state.lang === "ar" ? "en" : "ar";
        saveState();
        renderAll();
    });

    document.getElementById("roleParentBtn").addEventListener("click", () => {
        state.role = "parent";
        saveState();
        applyRoleState();
    });

    document.getElementById("roleTeacherBtn").addEventListener("click", () => {
        state.role = "teacher";
        saveState();
        applyRoleState();
    });

    document.getElementById("studentSelect").addEventListener("change", (e) => {
        state.activeStudentId = e.target.value;
        saveState();
        renderAll();
    });

    document.querySelectorAll(".nav-item").forEach((btn) => {
        btn.addEventListener("click", () => switchSection(btn.dataset.section));
    });

    document.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => switchSection(btn.dataset.jump));
    });

    document.getElementById("menuToggleBtn").addEventListener("click", () => {
        document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
        const keepAuth = {
            isAuthenticated: state.isAuthenticated,
            userName: state.userName,
            userEmail: state.userEmail,
            lang: state.lang,
            role: state.role
        };
        state = { ...createInitialData(), ...keepAuth };
        isPlayingVideo = false;
        videoProgress = 0;
        clearInterval(videoTimer);
        saveState();
        renderAll();
        showToast(t("toastReset"));
    });

    // Videos
    document.getElementById("togglePlayBtn").addEventListener("click", () => {
        if (!state.activeVideoId && state.videos[0]) {
            state.activeVideoId = state.videos[0].id;
        }
        if (!state.activeVideoId) return;
        if (isPlayingVideo) {
            isPlayingVideo = false;
            clearInterval(videoTimer);
            renderVideos();
        } else {
            startVideoPlayback(state.activeVideoId);
        }
    });

    document.getElementById("markWatchedBtn").addEventListener("click", () => markCurrentVideoWatched(false));

    document.querySelectorAll("#videoFilterGroup .chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.videoFilter = btn.dataset.filter;
            saveState();
            renderVideos();
        });
    });

    document.getElementById("addVideoForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("videoTitleInput").value.trim();
        const category = document.getElementById("videoCategoryInput").value;
        const duration = document.getElementById("videoDurationInput").value.trim();
        const url = document.getElementById("videoUrlInput").value.trim();
        const summary = document.getElementById("videoSummaryInput").value.trim();
        if (!title || !summary) return;

        const newVid = {
            id: `v_${Date.now()}`,
            category,
            duration,
            titleAr: title,
            titleEn: title,
            summaryAr: summary,
            summaryEn: summary,
            url
        };
        state.videos.unshift(newVid);
        state.activeVideoId = newVid.id;
        saveState();
        e.target.reset();
        renderVideos();
        renderOverview();
        showToast(t("toastSaved"));
    });

    // Performance & Skills
    document.getElementById("skillSelect").addEventListener("change", () => {
        const student = getStudent();
        if (!student) return;
        const skill = (student.skills || []).find((s) => s.id === document.getElementById("skillSelect").value);
        if (skill) document.getElementById("skillScoreInput").value = skill.score;
    });

    document.getElementById("updateSkillForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const student = getStudent();
        if (!student) return;
        const skillId = document.getElementById("skillSelect").value;
        const score = Math.min(100, Math.max(0, Number(document.getElementById("skillScoreInput").value)));
        const target = (student.skills || []).find((s) => s.id === skillId);
        if (!target) return;
        target.score = score;
        saveState();
        renderPerformance();
        renderOverview();
        showToast(t("toastSaved"));
    });

    // Notes
    document.querySelectorAll("#noteFilterGroup .chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.noteFilter = btn.dataset.filter;
            saveState();
            renderNotes();
        });
    });

    document.getElementById("noteForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const student = getStudent();
        if (!student) return;
        const category = document.getElementById("noteCategorySelect").value;
        const text = document.getElementById("noteTextInput").value.trim();
        if (!text) return;

        student.notes = Array.isArray(student.notes) ? student.notes : [];
        student.notes.push({
            id: `n_${Date.now()}`,
            authorRole: state.role,
            authorNameAr: state.userName || "",
            authorNameEn: state.userName || "",
            category,
            date: new Date().toISOString().slice(0, 10),
            textAr: text,
            textEn: text
        });
        saveState();
        e.target.reset();
        renderNotes();
        renderOverview();
        showToast(t("toastSaved"));
    });

    // Homework
    document.getElementById("homeworkForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const student = getStudent();
        if (!student) return;
        const title = document.getElementById("hwTitleInput").value.trim();
        const subject = document.getElementById("hwSubjectInput").value.trim();
        const dueDate = document.getElementById("hwDueInput").value || new Date().toISOString().slice(0, 10);
        const desc = document.getElementById("hwDescInput").value.trim();
        if (!title || !subject || !desc) return;

        student.homework = Array.isArray(student.homework) ? student.homework : [];
        student.homework.unshift({
            id: `h_${Date.now()}`,
            titleAr: title,
            titleEn: title,
            subjectAr: subject,
            subjectEn: subject,
            dueDate,
            descAr: desc,
            descEn: desc,
            completed: false
        });
        saveState();
        e.target.reset();
        renderHomework();
        renderOverview();
        showToast(t("toastSaved"));
    });

    // Attendance
    document.getElementById("attendanceForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const student = getStudent();
        if (!student) return;
        const date = document.getElementById("attDateInput").value || new Date().toISOString().slice(0, 10);
        const status = document.getElementById("attStatusSelect").value;
        const checkIn = document.getElementById("attCheckInInput").value;
        const checkOut = document.getElementById("attCheckOutInput").value;
        const guardian = document.getElementById("attGuardianInput").value.trim();

        student.attendance = Array.isArray(student.attendance) ? student.attendance : [];
        student.attendance.unshift({
            date,
            status,
            checkIn: status === "absent" ? "--" : checkIn,
            checkOut: status === "absent" ? "--" : checkOut,
            guardianAr: guardian,
            guardianEn: guardian
        });
        saveState();
        renderAttendance();
        renderOverview();
        showToast(t("toastSaved"));
    });

    // Assistant
    document.getElementById("chatForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("chatInput");
        const val = input.value.trim();
        if (!val) return;
        input.value = "";
        handleAssistantMessage(val);
    });

    document.getElementById("speakLastReplyBtn").addEventListener("click", () => {
        const student = getStudent();
        if (!student || !Array.isArray(student.chat)) return;
        const lastBot = [...student.chat].reverse().find((m) => m.sender === "bot");
        if (lastBot) {
            speakText(state.lang === "en" ? lastBot.textEn || lastBot.textAr : lastBot.textAr || lastBot.textEn);
        }
    });

    document.getElementById("saveApiKeyBtn").addEventListener("click", () => {
        const key = document.getElementById("geminiKeyInput").value.trim();
        if (key) {
            localStorage.setItem(API_KEY_STORAGE, key);
        } else {
            localStorage.removeItem(API_KEY_STORAGE);
        }
        showToast(t("toastKeySaved"));
    });

    document.getElementById("clearChatBtn").addEventListener("click", () => {
        const student = getStudent();
        if (!student) return;
        student.chat = [];
        saveState();
        renderAssistant();
    });
}

function renderAll() {
    applyDirectionAndLang();
    applyRoleState();
    renderStudentSelector();
    renderOverview();
    renderVideos();
    renderPerformance();
    renderNotes();
    renderHomework();
    renderAttendance();
    renderAssistant();
    switchSection(state.activeSection);
}

document.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById("hwDueInput").value = today;
    document.getElementById("attDateInput").value = today;

    bindEvents();
    setupVoiceRecognition();
    updateAuthView();
});
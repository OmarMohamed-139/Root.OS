const SUPABASE_URL = "https://nmszkaxvfpqqcxhwdfkg.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_QeoSNoU42ocIpMRMgylnZA_d3CpHMtr";

const STORAGE_KEY = "root_nursery_dashboard_v5";
const API_KEY_STORAGE = "root_nursery_gemini_api_key"; // legacy, removed on load
try { localStorage.removeItem(API_KEY_STORAGE); } catch { /* ignore */ }

const supabaseClient =
    window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes("PASTE_YOUR_")
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
        : null;

const I18N = {
    ar: {
        brandName: "Root Nursery",
        brandSub: "بوابة التواصل والمتابعة",
        loginTitle: "مرحباً بعودتك",
        loginSubtitle: "سجّل الدخول لمتابعة تقارير الطالب والواجبات والتواصل المباشر.",
        signupTitle: "إنشاء حساب جديد",
        signupSubtitle: "اعمل حساب بإيميلك، والحضانة هتربطه بطفلك.",
        forgotTitle: "استعادة كلمة المرور",
        forgotSubtitle: "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لتعيين كلمة مرور جديدة.",
        resetTitle: "تعيين كلمة مرور جديدة",
        resetSubtitle: "أدخل كلمة المرور الجديدة لحسابك (6 أحرف على الأقل).",
        signInTab: "تسجيل الدخول",
        signUpTab: "حساب جديد",
        forgotPasswordBtn: "نسيت كلمة المرور؟",
        sendResetLinkBtn: "إرسال رابط الاستعادة",
        backToSignIn: "العودة لتسجيل الدخول",
        newPasswordLabel: "كلمة المرور الجديدة (6 أحرف فأكثر)",
        confirmPasswordLabel: "تأكيد كلمة المرور الجديدة",
        updatePasswordBtn: "حفظ كلمة المرور الجديدة",
        toastResetSent: "تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني",
        toastPasswordMismatch: "كلمتا المرور غير متطابقتين",
        toastPasswordUpdated: "تم تحديث كلمة المرور بنجاح",
        loginRoleLabel: "نوع الحساب",
        loginNameLabel: "الاسم الكامل",
        loginEmailLabel: "البريد الإلكتروني",
        loginPasswordLabel: "كلمة المرور (6 أحرف فأكثر)",
        showPass: "إظهار",
        hidePass: "إخفاء",
        signInBtn: "تسجيل الدخول",
        signUpBtn: "إنشاء الحساب",
        logoutBtn: "تسجيل الخروج",
        toastLoginSuccess: "تم تسجيل الدخول بنجاح",
        toastSignUpSuccess: "تم إنشاء الحساب وتسجيل الدخول",
        toastLogoutSuccess: "تم تسجيل الخروج",
        toastConfigMissing: "يرجى إضافة SUPABASE_ANON_KEY في ملف app.js أولاً",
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
        navSpatial: "لوحة ثلاثية الأبعاد",
        nurseryInfoLabel: "معلومات الحضانة للمساعد",
        nurseryInfoHint: "المصاريف، المواعيد، السياسات، أرقام التواصل… المساعد بيرد على أسئلة الأهل العامة من هنا بس.",
        nurseryInfoPlaceholder: "مثال:\nمواعيد اليوم الدراسي: من 8 الصبح لـ 2 الضهر، الأحد للخميس.\nمصاريف KG1 و KG2 ...\nآخر ميعاد للاستلام 2:30.\nرقم الإدارة ...",
        saveInfoBtn: "حفظ المعلومات",
        toastInfoSaved: "تم حفظ معلومات الحضانة",
        aiThinking: "المساعد بيفكر…",
        aiReady: "متصل بـ Claude — بيفهم كلامك العادي بالعربي أو الإنجليزي.",
        aiReadyParent: "اسأل عن حضور ابنك أو واجباته أو أي حاجة عن الحضانة.",
        aiOffline: "المساعد الذكي مش متاح دلوقتي، دي ملخص سريع من البيانات:",
        aiNotConfigured: "المساعد الذكي محتاج يتفعّل على Supabase الأول (شوف ملف SETUP-AI.md).",
        aiUpdated: "تم تحديث السجلات بنجاح",
        spLive: "مباشر",
        spMetricAttendance: "الحضور",
        spMetricPerformance: "الأداء",
        spMetricHomework: "الواجبات",
        spDialAttendance: "نسبة الحضور",
        spDialPerformance: "متوسط الأداء",
        spDialHomework: "إنجاز الواجبات",
        spWeekTitle: "آخر أيام الحضور",
        spSkillsTitle: "خريطة المهارات",
        spNoteTitle: "آخر رسالة",
        spReply: "رد",
        spLessonTitle: "الدرس المقترح",
        spHighest: "الأعلى",
        spLowest: "الأدنى",
        spDomains: "المحاور",
        spTotal: "الإجمالي",
        spOpen: "فتح",
        spHint: "حرّك المؤشر لاستكشاف اللوحة",
        roleAdmin: "الإدارة",
        refreshData: "تحديث البيانات",
        toastRefreshed: "تم تحديث البيانات",
        toastCheckEmail: "تم إنشاء الحساب، افتح بريدك الإلكتروني لتأكيده",
        errNotAllowed: "مش مسموح لحسابك بالخطوة دي",
        errDuplicate: "البيان ده متسجل قبل كده",
        errGeneric: "حصلت مشكلة، حاول تاني",
        navAdmin: "الإدارة",
        hwTargetLabel: "الواجب لـ",
        hwTargetStudent: "الطالب ده بس",
        hwTargetClass: "الفصل كله",
        addStudentTitle: "إضافة طالب",
        nameArLabel: "الاسم بالعربي",
        nameEnLabel: "الاسم بالإنجليزي",
        classLabel: "الفصل",
        dobLabel: "تاريخ الميلاد",
        parentEmailLabel: "إيميل ولي الأمر (اختياري)",
        addStudentBtn: "إضافة الطالب",
        classesTitle: "الفصول والمعلمات",
        classesHint: "اختار المعلمة المسؤولة عن كل فصل.",
        studentsAdminTitle: "الطلاب وأولياء الأمور",
        studentsAdminHint: "ولي الأمر يشوف ابنه بس بعد ما تربط حسابه هنا بالإيميل.",
        studentLabel: "الطالب",
        parentsLabel: "أولياء الأمور",
        linkParentLabel: "ربط ولي أمر",
        linkBtn: "ربط",
        unlinkLabel: "إلغاء الربط",
        usersTitle: "المستخدمين والصلاحيات",
        usersHint: "أي حساب جديد بيبدأ ولي أمر. خلّي المعلمات معلمات من هنا.",
        nameLabel: "الاسم",
        roleLabel: "الدور",
        noTeacher: "بدون معلمة",
        noClass: "بدون فصل",
        parentNotFound: "مفيش حساب بالإيميل ده. ولي الأمر لازم يعمل حساب الأول.",
        parentLinked: "تم ربط ولي الأمر بالطالب",
        parentUnlinked: "تم إلغاء الربط",
        studentAdded: "تمت إضافة الطالب",
        roleChanged: "تم تغيير الدور",
        parentNotLinked: "حسابك لسه ما اتربطش بطفلك. كلّم الحضانة علشان تربطه بإيميلك.",
        staffNoStudents: "مفيش طلاب لسه. ضيف أول طالب من صفحة الإدارة.",
        signupTypeLabel: "نوع الحساب",
        signupSubtitleTeacher: "اعملي حسابك بإيميلك، وإدارة الحضانة هتفعّله كحساب معلمة.",
        signupTeacherHint: "حساب المعلمة بيتفعّل بعد موافقة إدارة الحضانة.",
        toastTeacherRequest: "تم إرسال طلبك، الإدارة هتفعّل حسابك قريب",
        teacherPending: "حسابك كمعلمة بانتظار تفعيل الإدارة. أول ما يتفعّل هتلاقي كل الأطفال هنا.",
        roleTeacherPending: "معلمة (بانتظار التفعيل)",
        teacherRequestsTitle: "طلبات حسابات المعلمين",
        teacherRequestsHint: "المعلمين اللي عملوا حساب بيستنوا هنا لحد ما تفعّلهم.",
        noRequests: "مفيش طلبات جديدة.",
        requestedOn: "طلب بتاريخ",
        approveBtn: "تفعيل",
        rejectBtn: "رفض",
        classOptional: "الفصل (اختياري)",
        teacherApproved: "تم تفعيل حساب المعلمة",
        teacherRejected: "تم رفض الطلب",
        teacherRequestTag: "طلب معلمة",
        noItems: "لا توجد بيانات مسجلة حالياً."
    },
    en: {
        brandName: "Root Nursery",
        brandSub: "Parent & Teacher Portal",
        loginTitle: "Welcome Back",
        loginSubtitle: "Sign in to access student updates, homework, and direct communication.",
        signupTitle: "Create Account",
        signupSubtitle: "Create an account with your email; the nursery will link it to your child.",
        forgotTitle: "Reset Password",
        forgotSubtitle: "Enter your email address to receive a password recovery link.",
        resetTitle: "Set New Password",
        resetSubtitle: "Enter a new password for your account (at least 6 characters).",
        signInTab: "Sign In",
        signUpTab: "Create Account",
        forgotPasswordBtn: "Forgot Password?",
        sendResetLinkBtn: "Send Reset Link",
        backToSignIn: "Back to Sign In",
        newPasswordLabel: "New Password (min 6 chars)",
        confirmPasswordLabel: "Confirm New Password",
        updatePasswordBtn: "Update Password",
        toastResetSent: "Password reset link sent to your email",
        toastPasswordMismatch: "Passwords do not match",
        toastPasswordUpdated: "Password updated successfully",
        loginRoleLabel: "Account Role",
        loginNameLabel: "Full Name",
        loginEmailLabel: "Email Address",
        loginPasswordLabel: "Password (min 6 chars)",
        showPass: "Show",
        hidePass: "Hide",
        signInBtn: "Sign In",
        signUpBtn: "Create Account",
        logoutBtn: "Sign Out",
        toastLoginSuccess: "Signed in successfully",
        toastSignUpSuccess: "Account created and signed in",
        toastLogoutSuccess: "Signed out",
        toastConfigMissing: "Please set SUPABASE_ANON_KEY in app.js first",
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
        navSpatial: "3D Dashboard",
        nurseryInfoLabel: "Nursery info for the assistant",
        nurseryInfoHint: "Fees, hours, policies, contacts… the assistant answers parents' general questions only from this.",
        nurseryInfoPlaceholder: "Example:\nSchool day: 8:00 AM – 2:00 PM, Sunday to Thursday.\nKG1 and KG2 fees ...\nLatest pick-up time 2:30 PM.\nOffice phone ...",
        saveInfoBtn: "Save Info",
        toastInfoSaved: "Nursery info saved",
        aiThinking: "Assistant is thinking…",
        aiReady: "Connected to Claude — understands plain Arabic or English.",
        aiReadyParent: "Ask about your child's attendance, homework, or anything about the nursery.",
        aiOffline: "The smart assistant isn't reachable right now. Here's a quick summary from the data:",
        aiNotConfigured: "The smart assistant needs to be enabled on Supabase first (see SETUP-AI.md).",
        aiUpdated: "Records updated successfully",
        spLive: "Live",
        spMetricAttendance: "Attendance",
        spMetricPerformance: "Performance",
        spMetricHomework: "Homework",
        spDialAttendance: "Attendance rate",
        spDialPerformance: "Average score",
        spDialHomework: "Homework done",
        spWeekTitle: "Recent attendance days",
        spSkillsTitle: "Skills skyline",
        spNoteTitle: "Latest message",
        spReply: "Reply",
        spLessonTitle: "Featured lesson",
        spHighest: "Highest",
        spLowest: "Lowest",
        spDomains: "Domains",
        spTotal: "Total",
        spOpen: "Open",
        spHint: "Move your cursor to explore",
        roleAdmin: "Admin",
        refreshData: "Refresh Data",
        toastRefreshed: "Data refreshed",
        toastCheckEmail: "Account created. Check your email to confirm it.",
        errNotAllowed: "Your account isn't allowed to do that",
        errDuplicate: "This is already recorded",
        errGeneric: "Something went wrong, please try again",
        navAdmin: "Management",
        hwTargetLabel: "Assign to",
        hwTargetStudent: "This student only",
        hwTargetClass: "The whole class",
        addStudentTitle: "Add Student",
        nameArLabel: "Name (Arabic)",
        nameEnLabel: "Name (English)",
        classLabel: "Class",
        dobLabel: "Date of Birth",
        parentEmailLabel: "Parent's email (optional)",
        addStudentBtn: "Add Student",
        classesTitle: "Classes & Teachers",
        classesHint: "Choose the teacher responsible for each class.",
        studentsAdminTitle: "Students & Parents",
        studentsAdminHint: "A parent sees their child only after you link their account here by email.",
        studentLabel: "Student",
        parentsLabel: "Parents",
        linkParentLabel: "Link a parent",
        linkBtn: "Link",
        unlinkLabel: "Unlink",
        usersTitle: "Users & Roles",
        usersHint: "Every new account starts as a parent. Make teachers here.",
        nameLabel: "Name",
        roleLabel: "Role",
        noTeacher: "No teacher",
        noClass: "No class",
        parentNotFound: "No account uses this email. The parent needs to sign up first.",
        parentLinked: "Parent linked to the student",
        parentUnlinked: "Link removed",
        studentAdded: "Student added",
        roleChanged: "Role updated",
        parentNotLinked: "Your account isn't linked to your child yet. Ask the nursery to link it to your email.",
        staffNoStudents: "No students yet. Add the first one from the Management page.",
        signupTypeLabel: "Account type",
        signupSubtitleTeacher: "Sign up with your email; the nursery admin will activate it as a teacher account.",
        signupTeacherHint: "Teacher accounts are activated by the nursery admin.",
        toastTeacherRequest: "Request sent. The admin will activate your account soon.",
        teacherPending: "Your teacher account is waiting for the admin to activate it. Once active, you'll see all the children here.",
        roleTeacherPending: "Teacher (pending)",
        teacherRequestsTitle: "Teacher account requests",
        teacherRequestsHint: "Teachers who signed up wait here until you activate them.",
        noRequests: "No new requests.",
        requestedOn: "Requested on",
        approveBtn: "Activate",
        rejectBtn: "Reject",
        classOptional: "Class (optional)",
        teacherApproved: "Teacher account activated",
        teacherRejected: "Request rejected",
        teacherRequestTag: "Teacher request",
        noItems: "No records available yet."
    }
};

function createInitialData() {
    return {
        isAuthenticated: false,
        userId: "",
        userName: "",
        userEmail: "",
        lang: "en",
        role: "parent", // "teacher" for teachers and admins (drives the teacher UI)
        isAdmin: false,
        pendingTeacher: false,
        activeSection: "overview",
        activeStudentId: "",
        videoFilter: "all",
        noteFilter: "all",
        activeVideoId: "",
        nurseryInfo: "",
        students: [],
        videos: [],
        classes: [],
        skillsCatalog: [],
        users: [],
        dataLoaded: false
    };
}

// UI preferences only — children's data is never stored in the browser
const PREF_KEYS = ["lang", "activeSection", "activeStudentId", "videoFilter", "noteFilter", "activeVideoId"];

let state = loadState();
let authMode = "signin"; // "signin" | "signup" | "forgot" | "reset"
let signupType = "parent"; // "parent" | "teacher"
let isPlayingVideo = false;
let videoTimer = null;
let videoProgress = 0;
let recognition = null;
let isRecording = false;

function loadState() {
    const base = createInitialData();
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return base;
        const parsed = JSON.parse(raw);
        PREF_KEYS.forEach((k) => {
            if (typeof parsed[k] === "string") base[k] = parsed[k];
        });
    } catch {
        /* ignore */
    }
    return base;
}

function saveState() {
    const prefs = {};
    PREF_KEYS.forEach((k) => (prefs[k] = state[k]));
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
        /* ignore */
    }
}

/* =========================================================
   Supabase data layer — قراءة وكتابة البيانات من الجداول
   ========================================================= */
const hhmm = (v) => (v ? String(v).slice(0, 5) : "");

function dbError(error) {
    console.error(error);
    const msg = String((error && error.message) || "");
    if (/row-level security|permission denied/i.test(msg)) return t("errNotAllowed");
    if (/duplicate key/i.test(msg)) return t("errDuplicate");
    return msg || t("errGeneric");
}

async function dbWrite(promise, okToast = true) {
    const { error } = await promise;
    if (error) {
        showToast(dbError(error));
        return false;
    }
    if (okToast) showToast(t("toastSaved"));
    return true;
}

let loadingPromise = null;

async function loadAllData() {
    if (!supabaseClient || !state.isAuthenticated) return;
    if (loadingPromise) return loadingPromise;
    loadingPromise = (async () => {
        const db = supabaseClient;
        const uid = state.userId;
        const rows = (r) => {
            if (r.error) throw r.error;
            return r.data || [];
        };
        const res = await Promise.all([
            db.from("profiles").select("id,full_name,email,role,requested_role").eq("id", uid).maybeSingle(),
            db.from("classes").select("id,name_ar,name_en,level,teacher_id").order("name_en"),
            db.from("students").select("id,name_ar,name_en,class_id,date_of_birth").eq("is_active", true).order("name_ar"),
            db.from("student_guardians").select("student_id,parent_id,relation"),
            db.from("profiles").select("id,full_name,email,role,requested_role,requested_at,created_at").order("full_name"),
            db.from("attendance").select("id,student_id,date,status,check_in,check_out,picked_up_by").order("date", { ascending: false }).limit(5000),
            db.from("notes").select("id,student_id,author_id,author_role,category,body,created_at").order("created_at", { ascending: true }).limit(5000),
            db.from("homework").select("id,class_id,student_id,title,subject,description,due_date,created_at").order("due_date", { ascending: false }).limit(2000),
            db.from("homework_status").select("homework_id,student_id,completed"),
            db.from("skills").select("id,label_ar,label_en,sort_order").eq("is_active", true).order("sort_order"),
            db.from("skill_scores").select("student_id,skill_id,score"),
            db.from("videos").select("id,title_ar,title_en,summary_ar,summary_en,category,duration,url,created_at").order("created_at", { ascending: false }),
            db.from("video_progress").select("student_id,video_id"),
            db.from("assistant_messages").select("id,student_id,sender,content,created_at").eq("user_id", uid).order("created_at", { ascending: true }).limit(1000),
            db.from("nursery_settings").select("assistant_info").eq("id", 1).maybeSingle()
        ]);
        const [meRes] = res;
        if (meRes.error) throw meRes.error;
        const me = meRes.data;
        const [classes, students, guardians, profiles, attendance, notes, homework, hwStatus, skills, scores, videos, progress, chat] =
            res.slice(1, 14).map(rows);
        const settings = res[14].data;

        // who am I
        const realRole = me ? me.role : "parent";
        state.isAdmin = realRole === "admin";
        state.pendingTeacher = realRole === "parent" && Boolean(me && me.requested_role === "teacher");
        state.role = realRole === "parent" ? "parent" : "teacher";
        state.userName = (me && me.full_name) || state.userName;

        const profileById = new Map(profiles.map((p) => [p.id, p]));
        const classById = new Map(classes.map((c) => [c.id, c]));
        const doneSet = new Set(hwStatus.filter((h) => h.completed).map((h) => `${h.homework_id}|${h.student_id}`));
        const skillById = new Map(skills.map((k) => [k.id, k]));

        state.classes = classes.map((c) => ({ ...c, teacherName: (profileById.get(c.teacher_id) || {}).full_name || "" }));
        state.skillsCatalog = skills;
        state.users = state.role === "teacher" ? profiles : [];
        state.nurseryInfo = (settings && settings.assistant_info) || "";

        state.videos = videos.map((v) => ({
            id: v.id,
            category: v.category,
            duration: v.duration || "",
            url: v.url || "",
            titleAr: v.title_ar || "",
            titleEn: v.title_en || "",
            summaryAr: v.summary_ar || "",
            summaryEn: v.summary_en || ""
        }));

        state.students = students.map((st) => {
            const cls = classById.get(st.class_id) || null;
            const teacher = cls ? profileById.get(cls.teacher_id) : null;
            const parentRows = guardians.filter((g) => g.student_id === st.id);
            const parentNames = parentRows.map((g) => (profileById.get(g.parent_id) || {}).full_name).filter(Boolean).join("، ");
            const studentHw = homework.filter((h) => h.student_id === st.id || (h.class_id && h.class_id === st.class_id));
            return {
                id: st.id,
                nameAr: st.name_ar,
                nameEn: st.name_en || "",
                classId: st.class_id,
                classAr: cls ? cls.name_ar : "—",
                classEn: cls ? cls.name_en : "—",
                teacherAr: teacher ? teacher.full_name : "—",
                teacherEn: teacher ? teacher.full_name : "—",
                parentAr: parentNames || "—",
                parentEn: parentNames || "—",
                parentIds: parentRows.map((g) => g.parent_id),
                attendance: attendance
                    .filter((r) => r.student_id === st.id)
                    .map((r) => ({
                        id: r.id,
                        date: r.date,
                        status: r.status,
                        checkIn: hhmm(r.check_in),
                        checkOut: hhmm(r.check_out),
                        guardianAr: r.picked_up_by || "",
                        guardianEn: r.picked_up_by || ""
                    })),
                notes: notes
                    .filter((n) => n.student_id === st.id)
                    .map((n) => ({
                        id: n.id,
                        authorRole: n.author_role === "parent" ? "parent" : "teacher",
                        authorNameAr: (profileById.get(n.author_id) || {}).full_name || "",
                        authorNameEn: (profileById.get(n.author_id) || {}).full_name || "",
                        category: n.category,
                        date: String(n.created_at).slice(0, 10),
                        textAr: n.body,
                        textEn: n.body
                    })),
                homework: studentHw.map((h) => ({
                    id: h.id,
                    forClass: !h.student_id,
                    titleAr: h.title,
                    titleEn: h.title,
                    subjectAr: h.subject || "",
                    subjectEn: h.subject || "",
                    dueDate: h.due_date,
                    descAr: h.description || "",
                    descEn: h.description || "",
                    completed: doneSet.has(`${h.id}|${st.id}`)
                })),
                skills: scores
                    .filter((sc) => sc.student_id === st.id && skillById.has(sc.skill_id))
                    .sort((a, b) => skillById.get(a.skill_id).sort_order - skillById.get(b.skill_id).sort_order)
                    .map((sc) => {
                        const k = skillById.get(sc.skill_id);
                        return { id: k.id, labelAr: k.label_ar, labelEn: k.label_en, score: sc.score };
                    }),
                watchedVideoIds: progress.filter((p) => p.student_id === st.id).map((p) => p.video_id),
                chat: chat
                    .filter((m) => m.student_id === st.id)
                    .map((m) => ({
                        id: m.id,
                        sender: m.sender === "assistant" ? "bot" : "user",
                        role: state.role,
                        textAr: m.content,
                        textEn: m.content
                    }))
            };
        });

        if (!state.students.some((s) => s.id === state.activeStudentId)) {
            state.activeStudentId = state.students[0] ? state.students[0].id : "";
        }
        if (!state.videos.some((v) => v.id === state.activeVideoId)) {
            state.activeVideoId = state.videos[0] ? state.videos[0].id : "";
        }
        state.dataLoaded = true;
        saveState();
    })();
    try {
        await loadingPromise;
    } catch (err) {
        showToast(dbError(err));
    } finally {
        loadingPromise = null;
    }
}

// re-render everything that shows data, without replaying page intros
function renderData() {
    applyRoleState();
    renderStudentSelector();
    renderOverview();
    renderVideos();
    renderPerformance();
    renderNotes();
    renderHomework();
    renderAttendance();
    renderAssistant();
    renderAdmin();
}

async function refreshData() {
    await loadAllData();
    renderData();
}

async function onSignedIn(user) {
    if (!user) return;
    state.isAuthenticated = true;
    state.userId = user.id;
    state.userEmail = user.email || "";
    state.userName = (user.user_metadata && user.user_metadata.full_name) || state.userName;
    await loadAllData();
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
    showToast._timer = setTimeout(() => box.classList.remove("show"), 2800);
}

function syncAuthModeUI() {
    const modeSwitch = document.getElementById("authModeSwitch");
    const loginForm = document.getElementById("loginForm");
    const forgotForm = document.getElementById("forgotForm");
    const updatePasswordForm = document.getElementById("updatePasswordForm");
    const forgotRow = document.getElementById("forgotRow");

    const showTabs = authMode === "signin" || authMode === "signup";
    modeSwitch.classList.toggle("hidden", !showTabs);
    loginForm.classList.toggle("hidden", !showTabs);
    forgotForm.classList.toggle("hidden", authMode !== "forgot");
    updatePasswordForm.classList.toggle("hidden", authMode !== "reset");

    if (showTabs) {
        const isSignUp = authMode === "signup";
        document.getElementById("modeSignInBtn").classList.toggle("active", !isSignUp);
        document.getElementById("modeSignUpBtn").classList.toggle("active", isSignUp);

        document.getElementById("signupNameField").classList.toggle("hidden", !isSignUp);
        document.getElementById("signupTypeField").classList.toggle("hidden", !isSignUp);
        document.querySelectorAll("[data-signup-type]").forEach((b) => b.classList.toggle("active", b.dataset.signupType === signupType));
        document.getElementById("signupTeacherHint").classList.toggle("hidden", signupType !== "teacher");
        document.getElementById("loginNameInput").required = isSignUp;
        forgotRow.classList.toggle("hidden", isSignUp);

        document.getElementById("loginTitleText").textContent = isSignUp ? t("signupTitle") : t("loginTitle");
        document.getElementById("loginSubtitleText").textContent = isSignUp
            ? t(signupType === "teacher" ? "signupSubtitleTeacher" : "signupSubtitle")
            : t("loginSubtitle");
        document.getElementById("loginSubmitBtn").textContent = isSignUp ? t("signUpBtn") : t("signInBtn");

    } else if (authMode === "forgot") {
        document.getElementById("loginTitleText").textContent = t("forgotTitle");
        document.getElementById("loginSubtitleText").textContent = t("forgotSubtitle");
        const prefillEmail = document.getElementById("loginEmailInput").value.trim();
        const forgotEmailInput = document.getElementById("forgotEmailInput");
        if (prefillEmail && !forgotEmailInput.value) {
            forgotEmailInput.value = prefillEmail;
        }
    } else if (authMode === "reset") {
        document.getElementById("loginTitleText").textContent = t("resetTitle");
        document.getElementById("loginSubtitleText").textContent = t("resetSubtitle");
    }
}

function updateAuthView() {
    fxResetTarget();
    const loginScreen = document.getElementById("loginScreen");
    const appShell = document.getElementById("appShell");

    if (authMode === "reset") {
        appShell.classList.add("hidden");
        loginScreen.classList.remove("hidden");
        applyDirectionAndLang();
        syncAuthModeUI();
        return;
    }

    if (state.isAuthenticated) {
        const wasHidden = appShell.classList.contains("hidden");
        loginScreen.classList.add("hidden");
        appShell.classList.remove("hidden");
        renderAll();
        moveNavIndicator(true);
        if (wasHidden) fxSidebarIntro();
    } else {
        appShell.classList.add("hidden");
        loginScreen.classList.remove("hidden");
        applyDirectionAndLang();
        syncAuthModeUI();
        fxLoginIntro();
    }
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

    const passPairs = [
        ["loginPasswordInput", "togglePassBtn"],
        ["newPasswordInput", "toggleNewPassBtn"]
    ];
    passPairs.forEach(([inputId, btnId]) => {
        const input = document.getElementById(inputId);
        const btn = document.getElementById(btnId);
        if (input && btn) {
            btn.textContent = input.type === "password" ? t("showPass") : t("hidePass");
        }
    });

    document.getElementById("chatInput").placeholder = t("chatPlaceholder");
    if (!document.getElementById("loginScreen").classList.contains("hidden")) {
        syncAuthModeUI();
    }
}

function applyRoleState() {
    document.body.classList.toggle("role-parent", state.role === "parent");
    document.body.classList.toggle("role-teacher", state.role === "teacher");

    document.body.classList.toggle("is-admin", Boolean(state.isAdmin));

    const roleText = state.isAdmin
        ? t("roleAdmin")
        : state.role === "teacher"
            ? t("roleTeacher")
            : state.pendingTeacher
                ? t("roleTeacherPending")
                : t("roleParent");
    document.getElementById("roleBadge").textContent = roleText;
    const sideChip = document.getElementById("sideRoleChip");
    if (sideChip) sideChip.innerHTML = `<i></i><span>${esc(roleText)}</span>`;

    const userBadge = document.getElementById("userDisplayBadge");
    if (userBadge) {
        userBadge.textContent = state.userName || state.userEmail || "";
        userBadge.classList.toggle("hidden", !userBadge.textContent);
    }
    const sideUser = document.getElementById("sideUserName");
    if (sideUser) sideUser.textContent = state.userName || state.userEmail || "";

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

// القايمة الجانبية على الموبايل
function setMenuOpen(open) {
    const sb = document.getElementById("sidebar");
    if (sb.classList.contains("open") === open) return;
    sb.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    document.getElementById("menuToggleBtn").setAttribute("aria-expanded", String(open));
    if (open) moveNavIndicator(true);
}

// على الموبايل كل صف بيتعرض ككارت، فكل خانة بتاخد اسم العمود بتاعها
function labelTableCells(table) {
    const heads = Array.from(table.querySelectorAll("thead th"), (th) => th.textContent.trim());
    table.querySelectorAll("tbody tr").forEach((tr) => {
        Array.from(tr.children).forEach((td, i) => {
            if (!td.hasAttribute("colspan") && heads[i]) td.dataset.label = heads[i];
        });
    });
}

function switchSection(sectionId) {
    if (!document.getElementById(`section-${sectionId}`)) sectionId = "overview";
    if (sectionId === "admin" && state.role !== "teacher") sectionId = "overview";
    if (sectionId !== "assistant") stopAhmed();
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
        assistant: "navAssistant",
        admin: "navAdmin"
    };
    document.getElementById("pageTitle").textContent = t(navMap[sectionId] || "navOverview");
    setMenuOpen(false);

    if (sectionId === "performance") {
        drawSkillsChart();
    }

    moveNavIndicator();
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: SP_REDUCED ? "auto" : "smooth" });

    if (sectionId === "overview") {
        render3D(true);
        start3D();
    } else {
        stop3D();
        fxIntro(document.getElementById(`section-${sectionId}`));
    }
}

function renderStudentSelector() {
    const select = document.getElementById("studentSelect");
    const student = getStudent();

    if (!state.students.length || !student) {
        select.innerHTML = `<option value="">—</option>`;
        document.getElementById("pageSubtitle").textContent = emptyStudentsText();
        document.getElementById("studentMetaBox").innerHTML = `<div>${esc(emptyStudentsText())}</div>`;
        return;
    }

    select.innerHTML = state.students
        .map((st) => `<option value="${esc(st.id)}" ${st.id === student.id ? "selected" : ""}>${esc(getLocalized(st, "name"))}</option>`)
        .join("");

    document.getElementById("pageSubtitle").textContent =
        `${getLocalized(student, "name")} — ${getLocalized(student, "class")} | ${t("teacherNameLabel")}: ${getLocalized(student, "teacher")}`;

    document.getElementById("studentMetaBox").innerHTML = `
    <div><strong>${t("studentGradeLabel")}:</strong> ${esc(getLocalized(student, "class"))}</div>
    <div><strong>${t("teacherNameLabel")}:</strong> ${esc(getLocalized(student, "teacher"))}</div>
    <div><strong>${t("parentNameLabel")}:</strong> ${esc(getLocalized(student, "parent"))}</div>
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
    // Overview is now the merged 3D board
    if (document.getElementById("stage3d")) render3D(false);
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
              <span>${esc(vid.duration || "--")}</span>
            </div>
            <h3 class="video-card-title">${esc(getLocalized(vid, "title"))}</h3>
            <p class="list-item-body">${esc(getLocalized(vid, "summary"))}</p>
          </div>
          <div class="list-item-actions">
            <button type="button" class="primary-btn" data-select-video="${esc(vid.id)}">${t("playVideo")}</button>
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

async function markCurrentVideoWatched(silent = false) {
    const student = getStudent();
    if (!student || !state.activeVideoId) return;
    if (Array.isArray(student.watchedVideoIds) && student.watchedVideoIds.includes(state.activeVideoId)) {
        renderVideos();
        if (!silent) showToast(t("toastSaved"));
        return;
    }
    const ok = await dbWrite(
        supabaseClient
            .from("video_progress")
            .upsert({ student_id: student.id, video_id: state.activeVideoId }, { onConflict: "student_id,video_id", ignoreDuplicates: true }),
        !silent
    );
    if (ok) await refreshData();
}

async function toggleHomework(studentId, homeworkId) {
    const st = state.students.find((s) => s.id === studentId);
    const hw = st && st.homework.find((h) => h.id === homeworkId);
    if (!hw) return;
    const ok = await dbWrite(
        supabaseClient
            .from("homework_status")
            .upsert({ homework_id: hw.id, student_id: st.id, completed: !hw.completed }, { onConflict: "homework_id,student_id" })
    );
    if (ok) await refreshData();
}

function renderPerformance() {
    const student = getStudent();
    const skills = student && Array.isArray(student.skills) ? student.skills : [];
    const avg = getAverageScore(student);
    document.getElementById("overallScoreBadge").textContent = `${avg}%`;

    const select = document.getElementById("skillSelect");
    const previous = select.value;
    const catalog = state.skillsCatalog || [];
    select.innerHTML = catalog.length
        ? catalog.map((k) => `<option value="${k.id}">${esc(state.lang === "en" ? k.label_en : k.label_ar)}</option>`).join("")
        : `<option value="">${t("noItems")}</option>`;
    if (catalog.some((k) => k.id === previous)) select.value = previous;
    const scored = skills.find((s) => s.id === select.value);
    document.getElementById("skillScoreInput").value = scored ? scored.score : "";

    if (!skills.length) {
        document.getElementById("skillsBreakdownList").innerHTML = `<p class="card-note">${t("noItems")}</p>`;
        drawSkillsChart();
        return;
    }

    document.getElementById("skillsBreakdownList").innerHTML = skills
        .map(
            (sk) => `
      <div class="skill-row">
        <div class="skill-row-head">
          <span>${esc(getLocalized(sk, "label"))}</span>
          <span>${Number(sk.score) || 0}%</span>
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
    const box = document.getElementById("skillsSky3d");
    if (!box) return;
    const student = getStudent();
    const skills = student && Array.isArray(student.skills) ? student.skills : [];
    box.innerHTML = buildSkyline(skills, true);
}

function buildSkyline(skills, animate) {
    if (!skills.length) return `<p class="card-note">${t("noItems")}</p>`;
    return `<div class="sky3d">
        ${skills.map((sk, i) => {
            const score = Math.min(100, Math.max(0, Number(sk.score) || 0));
            return `<div class="col3d-slot"><span class="col3d-val">${score}%</span><div class="col3d" style="height:${Math.max(3, score * 0.8)}%;${animate ? `animation-delay:${150 + i * 90}ms` : "animation:none"}"></div></div>`;
        }).join("")}
      </div>
      <div class="sky3d-labels">${skills.map((sk) => `<span title="${esc(getLocalized(sk, "label"))}">${esc(getLocalized(sk, "label"))}</span>`).join("")}</div>`;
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
          <p class="list-item-body">${esc(getLocalized(n, "text"))}</p>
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
            <span class="list-item-title">${esc(getLocalized(h, "title"))}</span>
            <span class="status-tag ${h.completed ? "status-done" : "status-pending"}">${h.completed ? t("doneStatus") : t("pendingStatus")}</span>
          </div>
          <div class="list-item-meta">${esc(getLocalized(h, "subject"))} | ${t("hwDueLabel")}: ${esc(h.dueDate || "")}</div>
          <p class="list-item-body" style="margin-top:6px;">${esc(getLocalized(h, "desc"))}</p>
          <div class="list-item-actions">
            <button type="button" class="secondary-btn" data-toggle-hw="${esc(h.id)}">
              ${h.completed ? t("markPendingBtn") : t("markDoneBtn")}
            </button>
          </div>
        </div>`
            )
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;

    listEl.querySelectorAll("[data-toggle-hw]").forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.disabled = true;
            toggleHomework(student.id, btn.dataset.toggleHw);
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
          <td>${esc(getLocalized(r, "guardian") || "--")}</td>
        </tr>`
            )
            .join("")
        : `<tr><td colspan="5">${t("noItems")}</td></tr>`;
}

function renderAssistant() {
    const student = getStudent();
    const chat = student && Array.isArray(student.chat) ? student.chat : [];
    document.getElementById("voiceStatusBar").textContent = isRecording ? t("voiceListening") : t("voiceIdle");

    const examples = {
        teacher: {
            ar: [
                "سجّل إن الطالب حضر النهارده 8:10 واللي استلمه باباه",
                "ضيف واجب: تلوين حرف الباء، التسليم بكرة",
                "اكتب ملاحظة للأهل إنه شارك كويس في نشاط الأرقام",
                "مين من الواجبات لسه ما خلصش؟"
            ],
            en: [
                "Mark the student present today at 8:10, picked up by his dad",
                "Add homework: color the letter B, due tomorrow",
                "Write a note to the parents that he did great in the numbers activity",
                "Which homework is still pending?"
            ]
        },
        parent: {
            ar: [
                "ابني حضر كام يوم من آخر أسبوع؟",
                "إيه الواجبات اللي لسه ما خلصتش؟",
                "المعلمة كتبت إيه عن ابني آخر مرة؟",
                "مواعيد الحضانة إيه؟"
            ],
            en: [
                "How many days did my child attend last week?",
                "Which homework is still pending?",
                "What did the teacher write about my child last?",
                "What are the nursery's hours?"
            ]
        }
    };
    const list = examples[state.role === "teacher" ? "teacher" : "parent"][state.lang === "ar" ? "ar" : "en"];

    const exContainer = document.getElementById("promptExamplesList");
    exContainer.innerHTML = list
        .map((ex) => `<button type="button" class="prompt-chip" data-sample-prompt="${escapeAttr(ex)}">${esc(ex)}</button>`)
        .join("");
    exContainer.querySelectorAll("[data-sample-prompt]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const el = state.role === "parent" ? ahmed() : null;
            if (el) el.ask(btn.dataset.samplePrompt);
            else handleAssistantMessage(btn.dataset.samplePrompt);
        });
    });

    const infoInput = document.getElementById("nurseryInfoInput");
    if (infoInput && document.activeElement !== infoInput) {
        infoInput.value = state.nurseryInfo || "";
        infoInput.placeholder = t("nurseryInfoPlaceholder");
    }

    const status = document.getElementById("aiStatus");
    if (status) {
        const ready = Boolean(supabaseClient);
        status.className = `ai-status ${ready ? "ready" : "off"}`;
        status.innerHTML = `<i></i><span>${ready ? (state.role === "teacher" ? t("aiReady") : t("aiReadyParent")) : t("aiNotConfigured")}</span>`;
    }

    const logEl = document.getElementById("chatLog");
    logEl.innerHTML = chat.length
        ? chat
            .map((m) => {
                const senderLabel =
                    m.sender === "user" ? ((m.role || state.role) === "teacher" ? t("roleTeacher") : t("roleParent")) : "Root Assistant";
                const text = state.lang === "en" ? m.textEn || m.textAr : m.textAr || m.textEn;
                return `
        <div class="chat-msg ${m.sender === "user" ? "user" : "bot"}${m.offline ? " offline" : ""}" dir="auto">
          <div class="chat-msg-meta">${senderLabel}</div>
          <div>${esc(text).replace(/\n/g, "<br>")}</div>
          ${m.actions ? `<div class="chat-actions">✓ ${esc(m.actions)}</div>` : ""}
        </div>`;
            })
            .join("")
        : `<p class="card-note">${t("noItems")}</p>`;
    if (assistantBusy) {
        logEl.insertAdjacentHTML("beforeend", `<div class="chat-msg bot typing" aria-label="${escapeAttr(t("aiThinking"))}"><span></span><span></span><span></span></div>`);
    }
    logEl.scrollTop = logEl.scrollHeight;
}

function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
}

let assistantBusy = false;

function localAssistantSummary() {
    const student = getStudent();
    if (!student) return t("noItems");
    const rate = getAttendanceRate(student);
    const avg = getAverageScore(student);
    const pendingHw = (student.homework || []).filter((h) => !h.completed).length;
    return state.lang === "ar"
        ? `ملخص ${student.nameAr || student.nameEn || ""}: نسبة الحضور ${rate}%، متوسط الأداء ${avg}%، والواجبات اللي لسه ${pendingHw}.`
        : `Summary for ${student.nameEn || student.nameAr || ""}: attendance ${rate}%, average score ${avg}%, ${pendingHw} homework items pending.`;
}

function localToday() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// أحمد (المساعد الصوتي): بيستخدم دخول المستخدم الحالي والطالب المختار، والسيرفر بيقرا بصلاحياته هو بس
window.ahmedContext = async () => {
    if (!supabaseClient || !state.isAuthenticated) return null;
    const { data } = await supabaseClient.auth.getSession();
    if (!data || !data.session) return null;
    const student = getStudent();
    return { token: data.session.access_token, studentId: student ? student.id : null, today: localToday() };
};

function ahmed() {
    const el = document.querySelector("roots-avatar");
    return el && typeof el.hang === "function" ? el : null;
}

function stopAhmed() {
    const el = ahmed();
    if (el) { if (el.call) el.hang(); if (el.halt) el.halt(); if (el.set) el.set("idle"); }
}

async function askSmartAssistant(text, studentId) {
    if (!supabaseClient) throw new Error("not_configured");
    const { data, error } = await supabaseClient.functions.invoke("nursery-assistant", {
        body: { message: text, studentId, lang: state.lang, today: localToday() }
    });
    if (error) throw error;
    if (!data || data.error) throw new Error((data && data.error) || "no_reply");
    return data;
}

async function handleAssistantMessage(text) {
    const cleanText = String(text || "").trim();
    if (!cleanText || assistantBusy) return;

    const student = getStudent();
    if (!student) {
        showToast(t("noItems"));
        return;
    }
    student.chat = Array.isArray(student.chat) ? student.chat : [];
    // show the question right away; the server stores the conversation
    student.chat.push({ id: `tmp_${Date.now()}`, sender: "user", role: state.role, textAr: cleanText, textEn: cleanText });
    assistantBusy = true;
    renderAssistant();

    let reply = "";
    let failed = false;
    let changed = 0;
    try {
        const data = await askSmartAssistant(cleanText, student.id);
        reply = (data.reply || "").trim();
        changed = Number(data.changed) || 0;
    } catch (err) {
        console.warn("Smart assistant unavailable:", err);
        failed = true;
        reply = `${t("aiOffline")}\n${localAssistantSummary()}`;
    }
    assistantBusy = false;

    if (failed) {
        student.chat.push({ id: `tmp_${Date.now()}_b`, sender: "bot", offline: true, textAr: reply, textEn: reply });
        renderAssistant();
    } else {
        await refreshData();
        if (changed) {
            const current = state.students.find((s) => s.id === student.id);
            const lastBot = current && [...current.chat].reverse().find((m) => m.sender === "bot");
            if (lastBot) lastBot.actions = t("aiUpdated");
            renderAssistant();
            showToast(t("aiUpdated"));
        }
    }
    speakText(reply);
}

function speakText(text) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = /[\u0600-\u06FF]/.test(text) ? "ar-EG" : "en-US";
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
    // Auth mode & login events
    document.querySelectorAll("[data-auth-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            authMode = btn.dataset.authMode;
            syncAuthModeUI();
        });
    });


    document.querySelectorAll("[data-signup-type]").forEach((btn) => {
        btn.addEventListener("click", () => {
            signupType = btn.dataset.signupType === "teacher" ? "teacher" : "parent";
            syncAuthModeUI();
        });
    });

    document.getElementById("openForgotBtn").addEventListener("click", () => {
        authMode = "forgot";
        syncAuthModeUI();
    });

    document.getElementById("backToLoginBtn").addEventListener("click", () => {
        authMode = "signin";
        syncAuthModeUI();
    });

    document.getElementById("forgotForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!supabaseClient) {
            showToast(t("toastConfigMissing"));
            return;
        }
        const email = document.getElementById("forgotEmailInput").value.trim();
        if (!email) return;

        try {
            const redirectUrl =
                window.location.protocol.startsWith("http")
                    ? `${window.location.origin}${window.location.pathname}`
                    : undefined;
            const options = redirectUrl ? { redirectTo: redirectUrl } : undefined;
            const { error } = await supabaseClient.auth.resetPasswordForEmail(email, options);
            if (error) throw error;

            e.target.reset();
            authMode = "signin";
            syncAuthModeUI();
            showToast(t("toastResetSent"));
        } catch (err) {
            showToast(err.message || "Failed to send reset link");
        }
    });

    document.getElementById("updatePasswordForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!supabaseClient) {
            showToast(t("toastConfigMissing"));
            return;
        }
        const newPassword = document.getElementById("newPasswordInput").value;
        const confirmPassword = document.getElementById("confirmNewPasswordInput").value;

        if (newPassword !== confirmPassword) {
            showToast(t("toastPasswordMismatch"));
            return;
        }

        try {
            const { data, error } = await supabaseClient.auth.updateUser({ password: newPassword });
            if (error) throw error;

            e.target.reset();
            authMode = "signin";
            if (data && data.user) {
                await onSignedIn(data.user);
            }
            updateAuthView();
            showToast(t("toastPasswordUpdated"));
        } catch (err) {
            showToast(err.message || "Failed to update password");
        }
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

    document.getElementById("toggleNewPassBtn").addEventListener("click", () => {
        const input = document.getElementById("newPasswordInput");
        input.type = input.type === "password" ? "text" : "password";
        document.getElementById("toggleNewPassBtn").textContent =
            input.type === "password" ? t("showPass") : t("hidePass");
    });

    document.getElementById("loginForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!supabaseClient) {
            showToast(t("toastConfigMissing"));
            return;
        }
        const submitBtn = document.getElementById("loginSubmitBtn");
        const name = document.getElementById("loginNameInput").value.trim();
        const email = document.getElementById("loginEmailInput").value.trim();
        const password = document.getElementById("loginPasswordInput").value;

        submitBtn.disabled = true;
        try {
            if (authMode === "signup") {
                // every new account starts as a parent; a teacher sign-up is a request the admin activates
                const asTeacher = signupType === "teacher";
                const { data, error } = await supabaseClient.auth.signUp({
                    email,
                    password,
                    options: { data: { full_name: name, ...(asTeacher ? { requested_role: "teacher" } : {}) } }
                });
                if (error) throw error;
                if (data.user && data.session) {
                    await onSignedIn(data.user);
                    e.target.reset();
                    signupType = "parent";
                    updateAuthView();
                    showToast(asTeacher ? t("toastTeacherRequest") : t("toastSignUpSuccess"));
                } else {
                    showToast(asTeacher ? `${t("toastCheckEmail")} — ${t("signupTeacherHint")}` : t("toastCheckEmail"));
                }
            } else {
                const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
                if (error) throw error;
                await onSignedIn(data.user);
                e.target.reset();
                updateAuthView();
                showToast(t("toastLoginSuccess"));
            }
        } catch (err) {
            showToast(err.message || "Authentication failed");
        } finally {
            submitBtn.disabled = false;
        }
    });

    document.getElementById("logoutBtn").addEventListener("click", async () => {
        stopAhmed();
        if (supabaseClient) await supabaseClient.auth.signOut();
        const lang = state.lang;
        state = { ...createInitialData(), lang };
        authMode = "signin";
        isPlayingVideo = false;
        clearInterval(videoTimer);
        stop3D();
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

    document.getElementById("studentSelect").addEventListener("change", (e) => {
        stopAhmed();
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
        setMenuOpen(!document.getElementById("sidebar").classList.contains("open"));
    });
    document.getElementById("navScrim").addEventListener("click", () => setMenuOpen(false));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && document.getElementById("sidebar").classList.contains("open")) {
            setMenuOpen(false);
            document.getElementById("menuToggleBtn").focus();
        }
    });
    window.addEventListener("resize", () => { if (window.innerWidth > 820) setMenuOpen(false); });
    document.querySelectorAll(".data-table").forEach((table) => {
        labelTableCells(table);
        new MutationObserver(() => labelTableCells(table)).observe(table, { childList: true, subtree: true });
    });

    document.getElementById("refreshDataBtn").addEventListener("click", async (e) => {
        e.currentTarget.disabled = true;
        await refreshData();
        e.currentTarget.disabled = false;
        showToast(t("toastRefreshed"));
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

    // every form below writes to Supabase; the button is locked until the save finishes
    const onSubmit = (formId, handler) => {
        const form = document.getElementById(formId);
        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const btn = form.querySelector('[type="submit"]');
            if (btn) btn.disabled = true;
            try {
                await handler(form);
            } finally {
                if (btn) btn.disabled = false;
            }
        });
    };

    onSubmit("addVideoForm", async (form) => {
        const title = document.getElementById("videoTitleInput").value.trim();
        const summary = document.getElementById("videoSummaryInput").value.trim();
        if (!title || !summary) return;
        const { data, error } = await supabaseClient
            .from("videos")
            .insert({
                title_ar: title,
                title_en: title,
                summary_ar: summary,
                summary_en: summary,
                category: document.getElementById("videoCategoryInput").value,
                duration: document.getElementById("videoDurationInput").value.trim() || null,
                url: document.getElementById("videoUrlInput").value.trim() || null
            })
            .select("id")
            .maybeSingle();
        if (error) return showToast(dbError(error));
        if (data) state.activeVideoId = data.id;
        form.reset();
        showToast(t("toastSaved"));
        await refreshData();
    });

    // Performance & Skills
    document.getElementById("skillSelect").addEventListener("change", () => {
        const student = getStudent();
        const skill = student && (student.skills || []).find((s) => s.id === document.getElementById("skillSelect").value);
        document.getElementById("skillScoreInput").value = skill ? skill.score : "";
    });

    onSubmit("updateSkillForm", async () => {
        const student = getStudent();
        const skillId = document.getElementById("skillSelect").value;
        const score = Math.round(Math.min(100, Math.max(0, Number(document.getElementById("skillScoreInput").value))));
        if (!student || !skillId || !Number.isFinite(score)) return;
        const ok = await dbWrite(
            supabaseClient.from("skill_scores").upsert({ student_id: student.id, skill_id: skillId, score }, { onConflict: "student_id,skill_id" })
        );
        if (ok) await refreshData();
    });

    // Notes
    document.querySelectorAll("#noteFilterGroup .chip-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.noteFilter = btn.dataset.filter;
            saveState();
            renderNotes();
        });
    });

    onSubmit("noteForm", async (form) => {
        const student = getStudent();
        const body = document.getElementById("noteTextInput").value.trim();
        if (!student || !body) return;
        // author and author role are filled in by the database from the signed-in account
        const ok = await dbWrite(
            supabaseClient.from("notes").insert({ student_id: student.id, category: document.getElementById("noteCategorySelect").value, body })
        );
        if (ok) {
            form.reset();
            await refreshData();
        }
    });

    // Homework
    onSubmit("homeworkForm", async (form) => {
        const student = getStudent();
        const title = document.getElementById("hwTitleInput").value.trim();
        const subject = document.getElementById("hwSubjectInput").value.trim();
        const desc = document.getElementById("hwDescInput").value.trim();
        if (!student || !title || !subject || !desc) return;
        const forClass = document.getElementById("hwTargetSelect").value === "class" && student.classId;
        const ok = await dbWrite(
            supabaseClient.from("homework").insert({
                ...(forClass ? { class_id: student.classId } : { student_id: student.id }),
                title,
                subject,
                description: desc,
                due_date: document.getElementById("hwDueInput").value || localToday()
            })
        );
        if (ok) {
            form.reset();
            document.getElementById("hwDueInput").value = localToday();
            await refreshData();
        }
    });

    // Attendance (one record per child per day — saving again corrects it)
    onSubmit("attendanceForm", async () => {
        const student = getStudent();
        if (!student) return;
        const status = document.getElementById("attStatusSelect").value;
        const absent = status === "absent";
        const ok = await dbWrite(
            supabaseClient.from("attendance").upsert(
                {
                    student_id: student.id,
                    date: document.getElementById("attDateInput").value || localToday(),
                    status,
                    check_in: absent ? null : document.getElementById("attCheckInInput").value || null,
                    check_out: absent ? null : document.getElementById("attCheckOutInput").value || null,
                    picked_up_by: document.getElementById("attGuardianInput").value.trim() || null
                },
                { onConflict: "student_id,date" }
            )
        );
        if (ok) await refreshData();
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
        if (lastBot) speakText(lastBot.textAr || lastBot.textEn);
    });

    document.getElementById("saveNurseryInfoBtn").addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        const info = document.getElementById("nurseryInfoInput").value.trim().slice(0, 8000);
        const { data, error } = await supabaseClient.from("nursery_settings").update({ assistant_info: info }).eq("id", 1).select("id");
        btn.disabled = false;
        if (error || !data || !data.length) return showToast(error ? dbError(error) : t("errNotAllowed"));
        state.nurseryInfo = info;
        showToast(t("toastInfoSaved"));
    });

    ["clearChatBtn", "clearChatBtnParent"].forEach((id) => {
        document.getElementById(id).addEventListener("click", async () => {
            const student = getStudent();
            if (!student) return;
            const ok = await dbWrite(
                supabaseClient.from("assistant_messages").delete().eq("user_id", state.userId).eq("student_id", student.id),
                false
            );
            if (ok) await refreshData();
        });
    });

    bindAdminEvents();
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
    renderAdmin();
    switchSection(state.activeSection);
}

document.addEventListener("DOMContentLoaded", async () => {
    const today = new Date().toISOString().slice(0, 10);
    document.getElementById("hwDueInput").value = today;
    document.getElementById("attDateInput").value = today;

    bindEvents();
    setupVoiceRecognition();

    if (supabaseClient) {
        supabaseClient.auth.onAuthStateChange(async (event, session) => {
            if (event === "PASSWORD_RECOVERY") {
                authMode = "reset";
                updateAuthView();
                return;
            }
            if (event === "SIGNED_OUT") {
                const lang = state.lang;
                state = { ...createInitialData(), lang };
                if (authMode !== "reset") updateAuthView();
            } else if (event === "SIGNED_IN" && session && session.user && authMode !== "reset"
                && (!state.isAuthenticated || state.userId !== session.user.id)) {
                // a different account signed in (e.g. another tab): load its data
                await onSignedIn(session.user);
                updateAuthView();
            }
        });

        const { data } = await supabaseClient.auth.getSession();
        if (authMode !== "reset") {
            if (data && data.session && data.session.user) {
                await onSignedIn(data.session.user);
            } else {
                state.isAuthenticated = false;
            }
        }
    }

    updateAuthView();
});
/* =========================================================
   3D Spatial Dashboard — لوحة ثلاثية الأبعاد
   ========================================================= */
const SP = {
    metric: "attendance",
    shown: 0,
    raf: null,
    clock: null,
    mx: 0,
    my: 0,
    sx: 0,
    sy: 0,
    bound: false
};
const SP_REDUCED = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
const SP_OUT = "cubic-bezier(.16,1,.3,1)";
const SP_A0 = -135;
const SP_SWEEP = 270;
const SP_CX = 130;
const SP_CY = 130;
const SP_R = 104;

function esc(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function spPol(a, r) {
    const rad = ((a - 90) * Math.PI) / 180;
    return [SP_CX + r * Math.cos(rad), SP_CY + r * Math.sin(rad)];
}

function spArc(a1, a2, r) {
    const [x1, y1] = spPol(a1, r);
    const [x2, y2] = spPol(a2, r);
    return `M${x1} ${y1}A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

function spMetric(student) {
    const att = student && Array.isArray(student.attendance) ? student.attendance : [];
    const skills = student && Array.isArray(student.skills) ? student.skills : [];
    const hw = student && Array.isArray(student.homework) ? student.homework : [];

    if (SP.metric === "performance") {
        const sorted = [...skills].sort((a, b) => Number(b.score) - Number(a.score));
        return {
            value: getAverageScore(student),
            label: t("spDialPerformance"),
            mini: [
                [t("spHighest"), sorted[0] ? `${sorted[0].score}%` : "--"],
                [t("spLowest"), sorted.length ? `${sorted[sorted.length - 1].score}%` : "--"],
                [t("spDomains"), skills.length]
            ]
        };
    }
    if (SP.metric === "homework") {
        const done = hw.filter((h) => h.completed).length;
        return {
            value: hw.length ? Math.round((done / hw.length) * 100) : 0,
            label: t("spDialHomework"),
            mini: [
                [t("doneStatus"), done],
                [t("pendingStatus"), hw.length - done],
                [t("spTotal"), hw.length]
            ]
        };
    }
    return {
        value: getAttendanceRate(student),
        label: t("spDialAttendance"),
        mini: [
            [t("statusPresent"), att.filter((r) => r.status === "present").length],
            [t("statusLate"), att.filter((r) => r.status === "late").length],
            [t("statusAbsent"), att.filter((r) => r.status === "absent").length]
        ]
    };
}

function spPaintDial(v) {
    SP.shown = v;
    const f = Math.max(0, Math.min(100, v)) / 100;
    const a2 = SP_A0 + SP_SWEEP * Math.max(0.001, f);
    const d = spArc(SP_A0, a2, SP_R);
    const arc = document.getElementById("spArc");
    if (!arc) return;
    arc.setAttribute("d", d);
    document.getElementById("spArcGlow").setAttribute("d", d);
    const [kx, ky] = spPol(a2, SP_R);
    const knob = document.getElementById("spKnob");
    knob.setAttribute("cx", kx);
    knob.setAttribute("cy", ky);
    document.querySelectorAll("#spTicks line").forEach((l) => {
        l.setAttribute("stroke", Number(l.dataset.i) / 30 <= f ? "rgba(247,243,235,.95)" : "rgba(255,255,255,.25)");
    });
    document.getElementById("spNum").textContent = `${Math.round(v)}%`;
}

function spAnimateDial(target, from = SP.shown) {
    if (SP_REDUCED) {
        spPaintDial(target);
        return;
    }
    const t0 = performance.now();
    const step = () => {
        const p = Math.min(1, (performance.now() - t0) / 900);
        const e = 1 - Math.pow(1 - p, 3);
        spPaintDial(from + (target - from) * e);
        if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}

function spRenderDialCard(student, animateFrom) {
    const card = document.getElementById("c3dDial");
    const m = spMetric(student);
    const metrics = [
        ["attendance", "spMetricAttendance"],
        ["performance", "spMetricPerformance"],
        ["homework", "spMetricHomework"]
    ];
    let ticks = "";
    for (let i = 0; i <= 30; i++) {
        const a = SP_A0 + (SP_SWEEP * i) / 30;
        const [x1, y1] = spPol(a, 80);
        const [x2, y2] = spPol(a, i % 5 ? 74 : 69);
        ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="${i % 5 ? 1.4 : 2.2}" stroke-linecap="round" data-i="${i}"/>`;
    }
    card.innerHTML = `
      <div class="metric3d" role="tablist">
        ${metrics.map(([k, key]) => `<button type="button" class="${SP.metric === k ? "active" : ""}" data-sp-metric="${k}">${t(key)}</button>`).join("")}
      </div>
      <div class="dial3d-wrap">
        <svg viewBox="0 0 260 260" aria-hidden="true">
          <defs>
            <linearGradient id="spGrad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stop-color="#9a7b4f"/>
              <stop offset=".55" stop-color="#d9c29a"/>
              <stop offset="1" stop-color="#f7f3eb"/>
            </linearGradient>
            <filter id="spGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
          </defs>
          <path d="${spArc(SP_A0, SP_A0 + SP_SWEEP, SP_R)}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="20" stroke-linecap="round"/>
          <path id="spArcGlow" fill="none" stroke="url(#spGrad)" stroke-width="20" stroke-linecap="round" opacity=".5" filter="url(#spGlow)"/>
          <path id="spArc" fill="none" stroke="url(#spGrad)" stroke-width="20" stroke-linecap="round"/>
          <g id="spTicks">${ticks}</g>
          <circle id="spKnob" r="9" fill="#fff" stroke="rgba(11,31,58,.25)" stroke-width="1"/>
        </svg>
        <div class="dial3d-center">
          <div class="dial3d-num" id="spNum">0%</div>
          <div class="dial3d-lbl">${esc(m.label)}</div>
        </div>
      </div>
      <div class="mini3d">
        ${m.mini.map(([l, v]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join("")}
      </div>`;

    card.querySelectorAll("[data-sp-metric]").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (SP.metric === btn.dataset.spMetric) return;
            const prev = SP.shown;
            SP.metric = btn.dataset.spMetric;
            spRenderDialCard(getStudent(), prev);
        });
    });

    spPaintDial(animateFrom);
    spAnimateDial(m.value, animateFrom);
}

function spDayLabel(dateStr) {
    const d = new Date(`${dateStr}T00:00:00`);
    if (isNaN(d)) return { wd: "--", day: "--" };
    const locale = state.lang === "ar" ? "ar-EG" : "en-US";
    return {
        wd: d.toLocaleDateString(locale, { weekday: "short" }),
        day: d.toLocaleDateString(locale, { day: "numeric" })
    };
}

function spClockText() {
    const locale = state.lang === "ar" ? "ar-EG" : "en-GB";
    return `${t("spLive")} · ${new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;
}

function render3D(withIntro = false) {
    const stage = document.getElementById("stage3d");
    if (!stage) return;
    const student = getStudent();

    // ---- Hero ----
    const hero = document.getElementById("c3dHero");
    if (!student) {
        hero.innerHTML = `<p class="empty3d">${emptyStudentsText()}</p>`;
    } else {
        const name = getLocalized(student, "name");
        const att = Array.isArray(student.attendance) ? student.attendance : [];
        const hw = Array.isArray(student.homework) ? student.homework : [];
        const watched = Array.isArray(student.watchedVideoIds) ? student.watchedVideoIds.length : 0;
        const week = att.slice(0, 7).reverse();
        hero.innerHTML = `
          <div class="hero3d-top">
            <div class="avatar3d">${esc((name || "R").trim().charAt(0))}</div>
            <div style="min-width:0">
              <h2 class="hero3d-name">${esc(name)}</h2>
              <div class="lbl3d">${esc(getLocalized(student, "class"))} · ${t("teacherNameLabel")}: ${esc(getLocalized(student, "teacher"))}</div>
            </div>
            <span class="live3d"><i></i><span id="spClock">${spClockText()}</span></span>
          </div>
          <div class="kpi3d-row">
            <div class="kpi3d" data-sp-jump="attendance"><b>${getAttendanceRate(student)}%</b><span class="lbl3d">${t("kpiAttendance")}</span></div>
            <div class="kpi3d" data-sp-jump="performance"><b>${getAverageScore(student)}%</b><span class="lbl3d">${t("kpiPerformance")}</span></div>
            <div class="kpi3d" data-sp-jump="homework"><b>${hw.filter((h) => h.completed).length}/${hw.length}</b><span class="lbl3d">${t("kpiHomework")}</span></div>
            <div class="kpi3d" data-sp-jump="videos"><b>${watched}/${state.videos.length}</b><span class="lbl3d">${t("kpiVideos")}</span></div>
          </div>
          <div class="lbl3d" style="margin-top:16px">${t("spWeekTitle")}</div>
          <div class="week3d">
            ${week.length
                ? week.map((r) => {
                    const dl = spDayLabel(r.date);
                    const st = ["present", "late", "absent"].includes(r.status) ? r.status : "present";
                    return `<div class="day3d" title="${esc(statusLabel(st))}">${esc(dl.wd)}<strong>${esc(dl.day)}</strong><i class="dot-${st}"></i></div>`;
                }).join("")
                : `<p class="empty3d">${t("noItems")}</p>`}
          </div>`;
    }

    // ---- Dial ----
    spRenderDialCard(student, withIntro ? 0 : SP.shown);

    // ---- Skills skyline ----
    const skillsCard = document.getElementById("c3dSkills");
    const skills = student && Array.isArray(student.skills) ? student.skills : [];
    skillsCard.innerHTML = `
      <div class="c3d-head"><h3 class="h3d">${t("spSkillsTitle")}</h3><span class="lbl3d">${getAverageScore(student)}%</span></div>
      ${skills.length ? buildSkyline(skills, withIntro) : `<p class="empty3d">${t("noItems")}</p>`}`;

    // ---- Homework ----
    const hwCard = document.getElementById("c3dHw");
    const hwList = student && Array.isArray(student.homework) ? student.homework : [];
    const done = hwList.filter((h) => h.completed).length;
    const pct = hwList.length ? Math.round((done / hwList.length) * 100) : 0;
    hwCard.innerHTML = `
      <div class="c3d-head"><h3 class="h3d">${t("todayHomeworkTitle")}</h3><button type="button" class="link-btn" data-sp-jump="homework">${t("viewAll")} · ${done}/${hwList.length}</button></div>
      <div class="bar3d"><i style="width:${pct}%"></i></div>
      ${hwList.length
          ? hwList.slice(0, 3).map((h) => `
            <div class="hw3d-item ${h.completed ? "done" : ""}">
              <button type="button" class="check3d" data-sp-hw="${esc(h.id)}" aria-label="${h.completed ? t("markPendingBtn") : t("markDoneBtn")}">${h.completed ? "✓" : ""}</button>
              <span>${esc(getLocalized(h, "title"))}</span>
            </div>`).join("")
          : `<p class="empty3d">${t("noItems")}</p>`}`;
    hwCard.querySelectorAll("[data-sp-hw]").forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.disabled = true;
            toggleHomework(student.id, btn.dataset.spHw);
        });
    });

    // ---- Latest note ----
    const noteCard = document.getElementById("c3dNote");
    const notes = student && Array.isArray(student.notes) ? student.notes : [];
    const last = notes[notes.length - 1];
    noteCard.innerHTML = `
      <div class="c3d-head"><h3 class="h3d">${t("spNoteTitle")}</h3>
        ${last ? `<span class="lbl3d">${last.authorRole === "teacher" ? t("roleTeacher") : t("roleParent")} · ${esc(last.date || "")}</span>` : ""}</div>
      ${last ? `<p class="quote3d">${esc(getLocalized(last, "text"))}</p>` : `<p class="empty3d" style="flex:1">${t("noItems")}</p>`}
      <button type="button" class="btn3d" data-sp-jump="notes">${t("spReply")}</button>`;

    // ---- Featured video ----
    const vidCard = document.getElementById("c3dVideo");
    const featured = state.videos.find((v) => v.id === state.activeVideoId) || state.videos[0] || null;
    vidCard.innerHTML = featured
        ? `
      <div class="lbl3d" style="color:#e2e8f0">${t("spLessonTitle")}</div>
      <h3 class="video3d-title">${esc(getLocalized(featured, "title"))}</h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><span class="pill3d">${esc(categoryLabel(featured.category))}</span><span class="pill3d">${esc(featured.duration || "--")}</span></div>
      <button type="button" class="video3d-play" id="spPlayBtn" aria-label="${t("playVideo")}">
        <svg width="18" height="18" viewBox="0 0 16 16"><path d="M4.5 2.5v11l9-5.5z" fill="#0b1f3a"/></svg>
      </button>`
        : `<div class="lbl3d" style="color:#e2e8f0">${t("spLessonTitle")}</div><p class="empty3d" style="margin-top:10px">${t("noItems")}</p>`;
    const playBtn = document.getElementById("spPlayBtn");
    if (playBtn && featured) {
        playBtn.addEventListener("click", () => {
            switchSection("videos");
            startVideoPlayback(featured.id);
        });
    }

    stage.querySelectorAll("[data-sp-jump]").forEach((btn) => {
        btn.addEventListener("click", () => switchSection(btn.dataset.spJump));
    });

    if (withIntro) spIntro();
}

function spIntro() {
    if (SP_REDUCED || !Element.prototype.animate) return;
    const win = document.getElementById("win3d");
    win.animate(
        [
            { transform: "translateZ(-240px) translateY(50px) scale(.92)", opacity: 0 },
            { transform: "none", opacity: 1 }
        ],
        { duration: 1300, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" }
    );
    document.querySelectorAll("#win3d .c3d").forEach((c, i) => {
        c.animate(
            [
                { transform: "translateY(26px) scale(.96)", opacity: 0, filter: "blur(6px)" },
                { transform: "none", opacity: 1, filter: "blur(0)" }
            ],
            { duration: 950, delay: 260 + i * 85, easing: SP_OUT, fill: "backwards" }
        );
    });
}

function start3D() {
    clearInterval(SP.clock);
    SP.clock = setInterval(() => {
        const el = document.getElementById("spClock");
        if (el) el.textContent = spClockText();
    }, 1000);
}

function stop3D() {
    if (SP.raf) cancelAnimationFrame(SP.raf);
    SP.raf = null;
    clearInterval(SP.clock);
    SP.clock = null;
}


/* =========================================================
   Global 3D engine — يطبّق نفس حركة الـ 3D على الموقع كله
   ========================================================= */
const FX = { mx: 0, my: 0, sx: 0, sy: 0, raf: null, target: null };

function fxCurrentTarget() {
    const login = document.getElementById("loginScreen");
    if (login && !login.classList.contains("hidden")) return document.querySelector(".login-card");
    return document.querySelector(".panel.active");
}

function fxResetTarget() {
    if (FX.target) FX.target.style.transform = "";
    FX.target = null;
}

function fxLoop() {
    FX.sx += (FX.mx - FX.sx) * 0.06;
    FX.sy += (FX.my - FX.sy) * 0.06;
    const target = fxCurrentTarget();
    if (target !== FX.target) {
        if (FX.target) FX.target.style.transform = "";
        FX.target = target;
    }
    if (target && window.innerWidth > 820) {
        const isLogin = target.classList.contains("login-card");
        const ry = isLogin ? 9 : 3.2;
        const rx = isLogin ? 7 : 2.4;
        const move = isLogin ? 10 : 8;
        if (!isLogin) {
            const area = document.querySelector(".content-area");
            const rect = target.getBoundingClientRect();
            // keep the tilt pivot at the middle of what is visible on screen
            const visibleMid = Math.min(rect.height, Math.max(0, window.innerHeight / 2 - rect.top));
            target.style.transformOrigin = `50% ${visibleMid}px`;
            if (area) {
                const aRect = area.getBoundingClientRect();
                area.style.perspectiveOrigin = `50% ${window.innerHeight / 2 - aRect.top}px`;
            }
        }
        target.style.transform =
            `rotateY(${(FX.sx * ry).toFixed(3)}deg) rotateX(${(-FX.sy * rx).toFixed(3)}deg) translate3d(${(FX.sx * -move).toFixed(2)}px, ${(FX.sy * -move * 0.75).toFixed(2)}px, 0)`;
    } else if (target) {
        target.style.transform = "";
    }
    fxSidebar();
    FX.raf = requestAnimationFrame(fxLoop);
}

function fxIntro(panel) {
    if (!panel || SP_REDUCED || !Element.prototype.animate) return;
    const items = panel.querySelectorAll(".kpi-card, .card");
    items.forEach((el, i) => {
        el.animate(
            [
                { transform: "translateZ(-180px) translateY(28px) scale(.95)", opacity: 0 },
                { transform: "none", opacity: 1 }
            ],
            { duration: 900, delay: 60 + i * 70, easing: SP_OUT, fill: "backwards" }
        );
    });
}

function fxLoginIntro() {
    const card = document.querySelector(".login-card");
    if (!card || SP_REDUCED || !Element.prototype.animate || fxLoginIntro.done) return;
    fxLoginIntro.done = true;
    card.animate(
        [
            { transform: "translateZ(-260px) translateY(50px) scale(.9)", opacity: 0 },
            { transform: "none", opacity: 1 }
        ],
        { duration: 1300, easing: "cubic-bezier(.2,.9,.25,1)", fill: "backwards" }
    );
}

function fxInit() {
    const INTERACTIVE = "button, a, input, textarea, select, label, form, .chat-log, .nav-item, .prompt-chip, [data-sp-jump], .list-item, .video-card";
    window.addEventListener("pointermove", (e) => {
        document.documentElement.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`);
        document.documentElement.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`);
        // freeze the tilt over anything you click or type in, so targets don't drift under the cursor
        if (e.target instanceof Element && e.target.closest(INTERACTIVE)) return;
        FX.mx = e.clientX / window.innerWidth - 0.5;
        FX.my = e.clientY / window.innerHeight - 0.5;
        document.documentElement.style.setProperty("--mx", `${(e.clientX / window.innerWidth) * 100}%`);
        document.documentElement.style.setProperty("--my", `${(e.clientY / window.innerHeight) * 100}%`);
    });
    document.addEventListener("pointerleave", () => {
        FX.mx = 0;
        FX.my = 0;
    });
    if (!SP_REDUCED && !FX.raf) FX.raf = requestAnimationFrame(fxLoop);
}

document.addEventListener("DOMContentLoaded", fxInit);


/* ---------- 3D sidebar ---------- */
function fxSidebar() {
    const sb = document.getElementById("sidebar");
    const shell = document.getElementById("appShell");
    if (!sb || !shell || shell.classList.contains("hidden")) return;
    if (window.innerWidth <= 820) {
        if (sb.style.transform) sb.style.transform = "";
        return;
    }
    const rtl = document.documentElement.dir === "rtl";
    const base = rtl ? -4 : 4; // the panel faces the content
    const ry = base + FX.sx * 3;
    const rx = -FX.sy * 2.2;
    sb.style.transform = `rotateY(${ry.toFixed(3)}deg) rotateX(${rx.toFixed(3)}deg) translate3d(${(FX.sx * -5).toFixed(2)}px, ${(FX.sy * -4).toFixed(2)}px, 0)`;
}

function moveNavIndicator(instant = false) {
    const ind = document.getElementById("navInd");
    const active = document.querySelector(".nav-item.active");
    if (!ind || !active) return;
    if (instant) ind.style.transition = "none";
    ind.style.top = `${active.offsetTop}px`;
    ind.style.height = `${active.offsetHeight}px`;
    ind.style.opacity = "1";
    if (instant) {
        void ind.offsetWidth;
        ind.style.transition = "";
    }
}

function fxSidebarIntro() {
    const sb = document.getElementById("sidebar");
    if (!sb || SP_REDUCED || !Element.prototype.animate || window.innerWidth <= 820) return;
    const rtl = document.documentElement.dir === "rtl";
    sb.querySelectorAll(".brand-box, .role-box, .student-box, .nav-item, .sidebar-footer").forEach((el, i) => {
        el.animate(
            [
                { transform: `translateX(${rtl ? 24 : -24}px) scale(.96)`, opacity: 0 },
                { transform: "none", opacity: 1 }
            ],
            { duration: 800, delay: 120 + i * 45, easing: SP_OUT, fill: "backwards" }
        );
    });
}

window.addEventListener("resize", () => moveNavIndicator(true));


/* =========================================================
   Management page — إدارة الطلاب وأولياء الأمور والصلاحيات
   ========================================================= */
function emptyStudentsText() {
    if (!state.dataLoaded) return t("noItems");
    if (state.pendingTeacher) return t("teacherPending");
    return state.role === "parent" ? t("parentNotLinked") : t("staffNoStudents");
}

function renderAdmin() {
    const section = document.getElementById("section-admin");
    if (!section || state.role !== "teacher") return;

    const classOptions = (selected) =>
        `<option value="">${t("noClass")}</option>` +
        state.classes
            .map((c) => `<option value="${esc(c.id)}" ${c.id === selected ? "selected" : ""}>${esc(state.lang === "en" ? c.name_en : c.name_ar)}</option>`)
            .join("");

    const addSel = document.getElementById("stClassSelect");
    const keep = addSel.value;
    addSel.innerHTML = classOptions(keep || (state.classes[0] && state.classes[0].id));

    const userById = new Map(state.users.map((u) => [u.id, u]));

    // students & their parents
    document.getElementById("studentsCountPill").textContent = String(state.students.length);
    document.getElementById("studentsAdminBody").innerHTML = state.students.length
        ? state.students
            .map((st) => {
                const parents = (st.parentIds || [])
                    .map((pid) => {
                        const u = userById.get(pid);
                        const label = u ? u.full_name || u.email : pid.slice(0, 8);
                        return `<span class="chip3d" title="${esc(u ? u.email : "")}">${esc(label)}
                            <button type="button" data-unlink="${esc(st.id)}|${esc(pid)}" aria-label="${escapeAttr(t("unlinkLabel"))}">×</button></span>`;
                    })
                    .join("");
                return `<tr>
                    <td><strong>${esc(st.nameAr)}</strong>${st.nameEn ? `<div class="lbl-sub" dir="ltr">${esc(st.nameEn)}</div>` : ""}</td>
                    <td><select class="select-input select-sm" data-st-class="${esc(st.id)}">${classOptions(st.classId)}</select></td>
                    <td><div class="chips3d">${parents || "—"}</div></td>
                    <td><div class="link-row">
                        <input type="email" class="text-input input-sm" dir="ltr" placeholder="parent@email.com" data-link-input="${esc(st.id)}" />
                        <button type="button" class="secondary-btn" data-link="${esc(st.id)}">${t("linkBtn")}</button>
                    </div></td>
                </tr>`;
            })
            .join("")
        : `<tr><td colspan="4">${t("staffNoStudents")}</td></tr>`;

    if (!state.isAdmin) return;

    // teacher account requests
    const requests = state.users
        .filter((u) => u.role === "parent" && u.requested_role === "teacher")
        .sort((a, b) => String(b.requested_at || b.created_at).localeCompare(String(a.requested_at || a.created_at)));
    document.getElementById("teacherRequestsPill").textContent = String(requests.length);
    document.getElementById("teacherRequestsCard").classList.toggle("has-requests", requests.length > 0);
    const badge = document.getElementById("navAdminBadge");
    badge.textContent = String(requests.length);
    badge.classList.toggle("hidden", !requests.length);
    const classChoices =
        `<option value="">${t("classOptional")}</option>` +
        state.classes.map((c) => `<option value="${esc(c.id)}">${esc(state.lang === "en" ? c.name_en : c.name_ar)}</option>`).join("");
    document.getElementById("teacherRequestsList").innerHTML = requests.length
        ? requests
            .map((u) => {
                const when = String(u.requested_at || u.created_at || "").slice(0, 10);
                return `<div class="list-item request-row">
                    <div class="request-who">
                        <span class="list-item-title">${esc(u.full_name || u.email)}</span>
                        <span class="list-item-meta" dir="ltr">${esc(u.email || "")}</span>
                        <span class="list-item-meta">${t("requestedOn")} ${esc(when)}</span>
                    </div>
                    <div class="request-actions">
                        <select class="select-input select-sm" data-request-class="${esc(u.id)}">${classChoices}</select>
                        <button type="button" class="primary-btn" data-approve-teacher="${esc(u.id)}">${t("approveBtn")}</button>
                        <button type="button" class="ghost-btn" data-reject-teacher="${esc(u.id)}">${t("rejectBtn")}</button>
                    </div>
                </div>`;
            })
            .join("")
        : `<p class="card-note">${t("noRequests")}</p>`;

    // classes & teachers
    const staffUsers = state.users.filter((u) => u.role === "teacher" || u.role === "admin");
    document.getElementById("classesAdminList").innerHTML = state.classes
        .map(
            (c) => `<div class="list-item class-row">
                <span class="list-item-title">${esc(state.lang === "en" ? c.name_en : c.name_ar)}</span>
                <select class="select-input select-sm" data-class-teacher="${esc(c.id)}">
                    <option value="">${t("noTeacher")}</option>
                    ${staffUsers.map((u) => `<option value="${esc(u.id)}" ${u.id === c.teacher_id ? "selected" : ""}>${esc(u.full_name || u.email)}</option>`).join("")}
                </select>
            </div>`
        )
        .join("");

    // users & roles
    const roles = [
        ["parent", t("roleParent")],
        ["teacher", t("roleTeacher")],
        ["admin", t("roleAdmin")]
    ];
    document.getElementById("usersCountPill").textContent = String(state.users.length);
    document.getElementById("usersAdminBody").innerHTML = state.users
        .map(
            (u) => `<tr>
                <td>${esc(u.full_name || "—")}${u.id === state.userId ? ` <span class="lbl-sub">(${state.lang === "ar" ? "أنت" : "you"})</span>` : ""}${u.role === "parent" && u.requested_role === "teacher" ? ` <span class="chip3d req-chip">${t("teacherRequestTag")}</span>` : ""}</td>
                <td dir="ltr" style="text-align:start">${esc(u.email || "—")}</td>
                <td><select class="select-input select-sm" data-user-role="${esc(u.id)}">
                    ${roles.map(([v, l]) => `<option value="${v}" ${u.role === v ? "selected" : ""}>${l}</option>`).join("")}
                </select></td>
            </tr>`
        )
        .join("");
}

async function linkParent(studentId, email) {
    const clean = String(email || "").trim().toLowerCase();
    if (!clean) return false;
    const user = state.users.find((u) => (u.email || "").toLowerCase() === clean);
    if (!user) {
        showToast(t("parentNotFound"));
        return false;
    }
    const { error } = await supabaseClient.from("student_guardians").insert({ student_id: studentId, parent_id: user.id });
    if (error && !/duplicate key/i.test(error.message || "")) {
        showToast(dbError(error));
        return false;
    }
    showToast(t("parentLinked"));
    return true;
}

function bindAdminEvents() {
    const section = document.getElementById("section-admin");

    const form = document.getElementById("addStudentForm");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = form.querySelector('[type="submit"]');
        const nameAr = document.getElementById("stNameAr").value.trim();
        if (!nameAr) return;
        btn.disabled = true;
        try {
            const { data, error } = await supabaseClient
                .from("students")
                .insert({
                    name_ar: nameAr,
                    name_en: document.getElementById("stNameEn").value.trim() || null,
                    class_id: document.getElementById("stClassSelect").value || null,
                    date_of_birth: document.getElementById("stDobInput").value || null
                })
                .select("id")
                .maybeSingle();
            if (error) return showToast(dbError(error));
            showToast(t("studentAdded"));
            const email = document.getElementById("stParentEmail").value;
            if (data && email.trim()) await linkParent(data.id, email);
            if (data) state.activeStudentId = data.id;
            form.reset();
            await refreshData();
        } finally {
            btn.disabled = false;
        }
    });

    section.addEventListener("click", async (e) => {
        const linkBtn = e.target.closest("[data-link]");
        if (linkBtn) {
            const sid = linkBtn.dataset.link;
            const input = section.querySelector(`[data-link-input="${CSS.escape(sid)}"]`);
            linkBtn.disabled = true;
            const ok = await linkParent(sid, input ? input.value : "");
            linkBtn.disabled = false;
            if (ok) await refreshData();
            return;
        }
        const approveBtn = e.target.closest("[data-approve-teacher]");
        if (approveBtn) {
            const uid = approveBtn.dataset.approveTeacher;
            const classSel = section.querySelector(`[data-request-class="${CSS.escape(uid)}"]`);
            approveBtn.disabled = true;
            const { data, error } = await supabaseClient.from("profiles").update({ role: "teacher" }).eq("id", uid).select("role");
            if (error || !data || !data.length || data[0].role !== "teacher") {
                showToast(error ? dbError(error) : t("errNotAllowed"));
                approveBtn.disabled = false;
                return;
            }
            if (classSel && classSel.value) {
                await dbWrite(supabaseClient.from("classes").update({ teacher_id: uid }).eq("id", classSel.value), false);
            }
            showToast(t("teacherApproved"));
            await refreshData();
            return;
        }
        const rejectBtn = e.target.closest("[data-reject-teacher]");
        if (rejectBtn) {
            rejectBtn.disabled = true;
            const { data, error } = await supabaseClient
                .from("profiles")
                .update({ requested_role: null, requested_at: null })
                .eq("id", rejectBtn.dataset.rejectTeacher)
                .select("id");
            if (error || !data || !data.length) showToast(error ? dbError(error) : t("errNotAllowed"));
            else showToast(t("teacherRejected"));
            await refreshData();
            return;
        }
        const unlinkBtn = e.target.closest("[data-unlink]");
        if (unlinkBtn) {
            const [sid, pid] = unlinkBtn.dataset.unlink.split("|");
            unlinkBtn.disabled = true;
            const ok = await dbWrite(supabaseClient.from("student_guardians").delete().eq("student_id", sid).eq("parent_id", pid), false);
            if (ok) {
                showToast(t("parentUnlinked"));
                await refreshData();
            }
        }
    });

    section.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && e.target.matches("[data-link-input]")) {
            e.preventDefault();
            const btn = section.querySelector(`[data-link="${CSS.escape(e.target.dataset.linkInput)}"]`);
            if (btn) btn.click();
        }
    });

    section.addEventListener("change", async (e) => {
        const el = e.target;
        if (el.matches("[data-st-class]")) {
            const ok = await dbWrite(supabaseClient.from("students").update({ class_id: el.value || null }).eq("id", el.dataset.stClass));
            if (ok) await refreshData();
        } else if (el.matches("[data-class-teacher]")) {
            const ok = await dbWrite(supabaseClient.from("classes").update({ teacher_id: el.value || null }).eq("id", el.dataset.classTeacher));
            if (ok) await refreshData();
        } else if (el.matches("[data-user-role]")) {
            const { data, error } = await supabaseClient.from("profiles").update({ role: el.value }).eq("id", el.dataset.userRole).select("role");
            if (error) showToast(dbError(error));
            else if (!data || !data.length || data[0].role !== el.value) showToast(t("errNotAllowed"));
            else showToast(t("roleChanged"));
            await refreshData();
        }
    });
}

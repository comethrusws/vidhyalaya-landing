/* A faithful, static reproduction of the Vidhyalaya admin UI, built from the
   product screenshots: dashboard, students and staff/users. */

type Screen = "dashboard" | "students" | "staff";

const groups = [
  { label: "Overview", items: ["Dashboard", "Students"], active: "Dashboard" },
  {
    label: "Academics",
    items: [
      "Classes",
      "Subjects",
      "Attendance",
      "Exams",
      "Exam Results",
      "Calendar",
      "Timetable",
      "Homework",
      "Library",
      "Admissions",
      "Notifications",
      "Transport",
      "Hostel",
    ],
  },
  {
    label: "Admin / Setup",
    items: ["School Profile", "Departments", "Academic Sessions", "Users", "Roles", "Inventory"],
  },
  { label: "Billing", items: ["Fee Structure", "Credit Bills"] },
];

const kpis = [
  { label: "Students", value: "25", note: "25 active · 13 classes", tone: "blue" },
  { label: "Staff members", value: "7", note: "Active accounts across the school", tone: "violet" },
  { label: "Collected this month", value: "NPR 0", note: "NPR 110,054 collected overall", tone: "green" },
  { label: "Outstanding fees", value: "NPR 35,440", note: "8 overdue bills need attention", tone: "amber" },
];

const payments = [
  { initials: "AS", name: "Aarav Sharma", detail: "Computer Lab Fee · 28 Kartik 2083", amount: "+NPR 391" },
  { initials: "AS", name: "Aarav Sharma", detail: "Examination Fee · 28 Kartik 2083", amount: "+NPR 533" },
];

const unpaid = [
  { name: "Sandesh Thapa", detail: "HAS-05-2063-005 · Tuition Fee · due 31 Shrawan 2083", amount: "NPR 4,250" },
  { name: "Sujan Tamang", detail: "HAS-04-2083-008 · Tuition Fee · due 31 Shrawan 2083", amount: "NPR 3,800" },
];

const students = [
  { initials: "BJ", name: "Basab Jha", meta: "2083c01s001 · HABS-01-2083-001 · LKG (A)", roll: "N/A", gender: "Male", guardian: "Basab Jha", admitted: "28 Kartik 2083" },
  { initials: "AS", name: "Aarav Sharma", meta: "2083c03s001 · HABS-03-2083-001 · Class 1 (A)", roll: "1", gender: "Male", guardian: "Rohan Sharma", admitted: "2 Shrawan 2083" },
  { initials: "DM", name: "Dipesh Maharjan", meta: "2083c03s007 · HABS-03-2083-007 · Class 1 (A)", roll: "7", gender: "Male", guardian: "Dipesh Maharjan", admitted: "20 Shrawan 2083" },
  { initials: "KS", name: "Karuna Shrestha", meta: "2083c03s006 · HABS-03-2083-006 · Class 1 (B)", roll: "6", gender: "Female", guardian: "Kiran Shrestha", admitted: "17 Shrawan 2083" },
  { initials: "KS", name: "Kiran Sharma", meta: "2083c03s005 · HABS-03-2083-005 · Class 1 (A)", roll: "5", gender: "Male", guardian: "Rohan Sharma", admitted: "14 Shrawan 2083" },
];

const staffRows = [
  { initials: "BA", name: "Bimala Adhikari", handle: "@teacher1", role: "Teacher" },
  { initials: "SR", name: "Sunita Regmi", handle: "@vp", role: "Vice Principal" },
  { initials: "RS", name: "Ramesh Shrestha", handle: "@accounts", role: "Accountant" },
  { initials: "PK", name: "Puja Karki", handle: "@reception", role: "Receptionist" },
  { initials: "KT", name: "Kiran Thapa", handle: "@teacher2", role: "Teacher" },
  { initials: "SM", name: "Sabina Maharjan", handle: "@library", role: "Librarian" },
];

function Side({ active }: { active: string }) {
  return (
    <aside className="ui-side">
      <div className="ui-brand">
        <span className="ui-brand__mark" />
        <span>
          <strong>Vidhyalaya EMIS</strong>
          <em>School management</em>
        </span>
      </div>
      <nav className="ui-nav">
        {groups.map((g) => (
          <div className="ui-nav__group" key={g.label}>
            <span className="ui-nav__label">{g.label}</span>
            {g.items.map((item) => (
              <span
                key={item}
                className={`ui-nav__item${item === active ? " is-active" : ""}`}
              >
                <i />
                {item}
              </span>
            ))}
          </div>
        ))}
      </nav>
      <div className="ui-user">
        <span className="ui-user__avatar">N</span>
        <span>
          <strong>School Administrator</strong>
          <em>Admin</em>
        </span>
      </div>
    </aside>
  );
}

function Top({ crumb }: { crumb: string }) {
  return (
    <div className="ui-top">
      <div className="ui-crumb">
        <span className="ui-crumb__lines" />
        <span>Vidhyalaya</span>
        <em>/</em>
        <strong>{crumb}</strong>
      </div>
      <div className="ui-top__right">
        <span className="ui-school">
          <i />
          HABS
        </span>
        <span className="ui-search">Search</span>
        <span className="ui-avatar">SA</span>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="ui-main">
      <div className="ui-head">
        <div>
          <span className="ui-kicker">HABS</span>
          <h4>Himalayan Academy of Basic Sciences</h4>
          <p>Academic session 2083 · Kathmandu</p>
        </div>
        <div className="ui-head__actions">
          <span className="ui-btn">Refresh</span>
          <span className="ui-btn ui-btn--solid">Collect fees</span>
        </div>
      </div>

      <div className="ui-kpis">
        {kpis.map((k) => (
          <div className={`ui-kpi ui-kpi--${k.tone}`} key={k.label}>
            <span className="ui-kpi__label">{k.label}</span>
            <strong>{k.value}</strong>
            <em>{k.note}</em>
          </div>
        ))}
      </div>

      <div className="ui-cols">
        <div className="ui-card">
          <div className="ui-card__head">
            <div>
              <strong>Fee collections</strong>
              <p>Payments received over the last 6 months.</p>
            </div>
            <div className="ui-card__value">
              <em>This month</em>
              <strong>NPR 0</strong>
            </div>
          </div>
          <div className="ui-chart">
            <div className="ui-chart__y">
              <span>NPR 60K</span>
              <span>NPR 45K</span>
              <span>NPR 30K</span>
              <span>NPR 15K</span>
              <span>NPR 0</span>
            </div>
            <svg viewBox="0 0 560 180" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="uiFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1f9264" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#1f9264" stopOpacity="0" />
                </linearGradient>
              </defs>
              <g stroke="#e6ece7" strokeWidth="1">
                <path d="M0 20h560M0 60h560M0 100h560M0 140h560M0 180h560" />
              </g>
              <path
                d="M0 152C40 150 62 112 100 94c30-14 48-50 100-48 40 2 52 40 100 48 40 6 58 0 100 6 40 6 68 22 116 42 20 8 30 10 44 10v28H0z"
                fill="url(#uiFill)"
              />
              <path
                d="M0 152C40 150 62 112 100 94c30-14 48-50 100-48 40 2 52 40 100 48 40 6 58 0 100 6 40 6 68 22 116 42 20 8 30 10 44 10"
                fill="none"
                stroke="#1f9264"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <div className="ui-chart__x">
              <span>Asar 2083</span>
              <span>Shrawan 2083</span>
              <span>Bhadra 2083</span>
              <span>Aswin 2083</span>
              <span>Kartik 2083</span>
              <span>Mangir 2083</span>
            </div>
          </div>
        </div>

        <div className="ui-side-stack">
          <div className="ui-card">
            <strong className="ui-card__title">Collection rate</strong>
            <p className="ui-card__note">How much of the billed amount is collected.</p>
            <div className="ui-rate">
              <strong>75.6%</strong>
              <em>NPR 110,054 of NPR 145,520</em>
            </div>
            <div className="ui-bar">
              <span style={{ width: "75.6%" }} />
            </div>
            <div className="ui-duo">
              <span>
                <em>Total billed</em>
                <strong>NPR 145,520</strong>
              </span>
              <span>
                <em>Outstanding</em>
                <strong>NPR 35,440</strong>
              </span>
            </div>
          </div>

          <div className="ui-card">
            <strong className="ui-card__title">Quick actions</strong>
            <div className="ui-quick">
              {[
                ["Collect fees", "Record a payment"],
                ["Add student", "New admission"],
                ["Fee structure", "Set fees by class"],
                ["Reports", "Fee and finance reports"],
              ].map(([t, s]) => (
                <span className="ui-quick__item" key={t}>
                  <i />
                  <strong>{t}</strong>
                  <em>{s}</em>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="ui-cols ui-cols--even">
        <div className="ui-card">
          <div className="ui-card__head">
            <div>
              <strong>Recent payments</strong>
              <p>Latest receipts issued by the school.</p>
            </div>
            <span className="ui-link">View all →</span>
          </div>
          <div className="ui-list">
            {payments.map((p) => (
              <div className="ui-row" key={p.detail}>
                <span className="ui-row__avatar">{p.initials}</span>
                <span className="ui-row__body">
                  <strong>{p.name}</strong>
                  <em>{p.detail}</em>
                </span>
                <span className="ui-row__amount">{p.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-card">
          <div className="ui-card__head">
            <div>
              <strong>Largest unpaid balances</strong>
              <p>Students with the highest unpaid fees.</p>
            </div>
            <span className="ui-link">Collect →</span>
          </div>
          <div className="ui-list">
            {unpaid.map((p) => (
              <div className="ui-row" key={p.name}>
                <span className="ui-row__body">
                  <strong>{p.name}</strong>
                  <em>{p.detail}</em>
                </span>
                <span className="ui-row__right">
                  <span className="ui-row__amount">{p.amount}</span>
                  <span className="ui-tag">Overdue</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Students() {
  return (
    <div className="ui-main">
      <div className="ui-head">
        <div>
          <h4>Students</h4>
          <p>Student records, admissions and guardians. Use filters to find students quickly.</p>
        </div>
        <div className="ui-head__actions">
          <span className="ui-btn ui-btn--solid">+ Add Student</span>
        </div>
      </div>

      <div className="ui-chips">
        {[
          ["Total students", "25", "blue"],
          ["Boys", "13", "green"],
          ["Girls", "12", "pink"],
          ["Active", "25", "violet"],
          ["Not active", "0", "amber"],
        ].map(([label, value, tone]) => (
          <div className={`ui-chip ui-chip--${tone}`} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="ui-table">
        <div className="ui-table__bar">
          <span className="ui-search ui-search--wide">Search by name, student code, admission no, guardian</span>
          <span className="ui-table__tools">
            <em>25 records</em>
            <span className="ui-btn ui-btn--xs">Export</span>
            <span className="ui-btn ui-btn--xs">Columns</span>
          </span>
        </div>
        <div className="ui-tr ui-tr--head">
          <span>Student</span>
          <span>Roll number</span>
          <span>Gender</span>
          <span>Guardian</span>
          <span>Admitted</span>
          <span>Status</span>
        </div>
        {students.map((s) => (
          <div className="ui-tr" key={s.name}>
            <span className="ui-tr__student">
              <i className="ui-row__avatar">{s.initials}</i>
              <span>
                <strong>{s.name}</strong>
                <em>{s.meta}</em>
              </span>
            </span>
            <span>N/A</span>
            <span>{s.gender}</span>
            <span>{s.guardian}</span>
            <span>{s.admitted}</span>
            <span>
              <span className="ui-status">Active</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Staff() {
  return (
    <div className="ui-main">
      <div className="ui-head">
        <div>
          <h4>Staff &amp; users</h4>
          <p>Staff accounts, departments, roles and access.</p>
        </div>
        <div className="ui-head__actions">
          <span className="ui-btn ui-btn--solid">+ Add Staff member</span>
        </div>
      </div>

      <div className="ui-chips">
        {[
          ["Total staff", "7", "blue"],
          ["Teaching", "0", "green"],
          ["Non-teaching", "0", "violet"],
          ["Active", "7", "amber"],
        ].map(([label, value, tone]) => (
          <div className={`ui-chip ui-chip--${tone}`} key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>

      <div className="ui-table">
        <div className="ui-table__bar">
          <span className="ui-search ui-search--wide">Search staff by name, username, department, role</span>
          <span className="ui-table__tools">
            <em>7 records</em>
            <span className="ui-btn ui-btn--xs">Export</span>
          </span>
        </div>
        <div className="ui-tr ui-tr--head ui-tr--staff">
          <span>Staff member</span>
          <span>Department</span>
          <span>Role</span>
          <span>Status</span>
        </div>
        {staffRows.map((s) => (
          <div className="ui-tr ui-tr--staff" key={s.handle}>
            <span className="ui-tr__student">
              <i className="ui-row__avatar">{s.initials}</i>
              <span>
                <strong>{s.name}</strong>
                <em>{s.handle}</em>
              </span>
            </span>
            <span>N/A</span>
            <span>{s.role}</span>
            <span>
              <span className="ui-status">Active</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppMock({
  screen = "dashboard",
  className,
}: {
  screen?: Screen;
  className?: string;
}) {
  const active = screen === "students" ? "Students" : screen === "staff" ? "Users" : "Dashboard";
  const crumb = screen === "students" ? "Students" : screen === "staff" ? "Users" : "Dashboard";

  return (
    <div className={`ui ${className ?? ""}`} aria-hidden="true">
      <Side active={active} />
      <div className="ui-body">
        <Top crumb={crumb} />
        {screen === "dashboard" && <Dashboard />}
        {screen === "students" && <Students />}
        {screen === "staff" && <Staff />}
      </div>
    </div>
  );
}

export function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="browser">
      <div className="browser__bar">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">emis.vidhyalaya.com.np</span>
      </div>
      <div className="browser__screen">{children}</div>
    </div>
  );
}

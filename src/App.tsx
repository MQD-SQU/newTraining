const supervisorRequests = [
  {
    id: "req-1",
    name: "Azzan Mohammed Yousef Al-Rashid",
    email: "s123456@student.squ.edu.om",
    status: "Pending",
    submitted: "7 Dec 25",
  },
  {
    id: "req-2",
    name: "Azzan Mohammed Yousef Al-Rashid",
    email: "s123456@student.squ.edu.om",
    status: "Pending",
    submitted: "7 Dec 25",
    company: {
      name: "Omantel",
      supervisor: "Mr. Samir Al-Mahmoud",
      start: "7 Dec 25",
      end: "7 Jun 26",
    },
  },
];

const adtcsRequests = [
  {
    id: "adtcs-1",
    name: "Azzan Mohammed Yousef Al-Rashid",
    email: "s123456@student.squ.edu.om",
    status: "Waiting Supervisor Action",
    submitted: "7 Dec 25",
  },
  {
    id: "adtcs-2",
    name: "Azzan Mohammed Yousef Al-Rashid",
    email: "s123456@student.squ.edu.om",
    status: "Waiting Supervisor Action",
    submitted: "7 Dec 25",
    company: {
      name: "Omantel",
      supervisor: "Mr. Samir Al-Mahmoud",
      start: "7 Dec 25",
      end: "7 Jun 26",
    },
  },
];

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="seal">SQU</div>
          <div>
            <p className="brand-title">جامعة السلطان قابوس</p>
            <p className="brand-subtitle">Sultan Qaboos University</p>
          </div>
        </div>
      </header>

      <main className="content">
        <section className="page-block">
          <div className="login-card">
            <div className="login-header">
              <h2>Sign in</h2>
              <p>Please sign in to continue</p>
            </div>
            <div className="login-form">
              <label>
                Email
                <input type="email" placeholder="Email" />
              </label>
              <label>
                Password
                <input type="password" placeholder="Password" />
              </label>
              <button type="button">Login</button>
            </div>
          </div>
        </section>

        <section className="page-block">
          <div className="request-card">
            <h2>Student Training Request</h2>
            <div className="checklist">
              <label>
                <input type="checkbox" /> I confirm that I have completed 80 credit
                hours before the summer term.
              </label>
              <label>
                <input type="checkbox" /> I confirm that I have completed the
                required courses for training: COMP4100.
              </label>
            </div>
            <div className="upload-box">
              <span>Upload Transcript (PDF)</span>
              <div className="upload-icon">⇪</div>
            </div>
            <div className="offer-section">
              <div className="offer-toggle">
                <label>
                  <input type="checkbox" /> I have a training offer
                </label>
                <label className="active">
                  <input type="checkbox" defaultChecked /> I have a training offer
                </label>
              </div>
              <div className="offer-form">
                <label>
                  Company Name
                  <input type="text" placeholder="Company Name" />
                </label>
                <label>
                  Supervisor Email
                  <input type="email" placeholder="Supervisor Email" />
                </label>
                <label>
                  Start Date
                  <input type="text" placeholder="Start Date" />
                </label>
                <label>
                  End Date
                  <input type="text" placeholder="End Date" />
                </label>
                <div className="upload-box">
                  <span>Upload Offer Letter (PDF)</span>
                  <div className="upload-icon">⇪</div>
                </div>
              </div>
            </div>
            <button className="apply-btn" type="button">
              Apply Now
            </button>
          </div>
        </section>

        <section className="page-block">
          <div className="dashboard">
            <div className="dashboard-header">
              <div>
                <h2>Student Training Requests</h2>
                <p>Review and approve training applications submitted by your assigned students</p>
              </div>
              <div className="tabs">
                <button className="tab">All</button>
                <button className="tab active">Pending (4)</button>
                <button className="tab">Approved (8)</button>
                <button className="tab">Rejected (1)</button>
              </div>
            </div>

            <div className="request-list">
              {supervisorRequests.map((request) => (
                <article key={request.id} className="request-item">
                  <div className="request-header">
                    <div>
                      <h3>{request.name}</h3>
                      <p>Email: {request.email}</p>
                    </div>
                    <span className="status-pill">{request.status}</span>
                  </div>
                  <div className="document-row">
                    <div>
                      <p className="doc-title">Student Academic Transcript</p>
                      <p className="doc-meta">View student's official academic record</p>
                    </div>
                    <button className="download-btn" type="button">
                      Download
                    </button>
                  </div>
                  {request.company && (
                    <div className="offer-details">
                      <div className="offer-header">
                        <span>Training Offer Details</span>
                        <button className="download-btn" type="button">
                          Download Offer Letter
                        </button>
                      </div>
                      <div className="offer-grid">
                        <div>
                          <p className="label">Company Name</p>
                          <p>{request.company.name}</p>
                        </div>
                        <div>
                          <p className="label">Company Supervisor</p>
                          <p>{request.company.supervisor}</p>
                        </div>
                        <div>
                          <p className="label">Start Date</p>
                          <p>{request.company.start}</p>
                        </div>
                        <div>
                          <p className="label">End Date</p>
                          <p>{request.company.end}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="actions">
                    <button className="reject" type="button">
                      Reject
                    </button>
                    <button className="approve" type="button">
                      Approve
                    </button>
                  </div>
                  <p className="submitted">Submitted: {request.submitted}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="page-block">
          <div className="dashboard">
            <div className="dashboard-header">
              <div>
                <h2>Final Training Approval</h2>
                <p>Review supervisor-approved applications and issue final training decisions</p>
              </div>
              <div className="tabs">
                <button className="tab">Waiting Supervisor Action</button>
                <button className="tab active">Pending Final Approval</button>
                <button className="tab">Final Approved</button>
                <button className="tab">Rejected</button>
              </div>
            </div>

            <div className="request-list">
              {adtcsRequests.map((request) => (
                <article key={request.id} className="request-item">
                  <div className="request-header">
                    <div>
                      <h3>{request.name}</h3>
                      <p>Email: {request.email}</p>
                    </div>
                    <span className="status-pill warn">{request.status}</span>
                  </div>
                  <div className="document-row">
                    <div>
                      <p className="doc-title">Student Academic Transcript</p>
                      <p className="doc-meta">View student's official academic record</p>
                    </div>
                    <button className="download-btn" type="button">
                      Download
                    </button>
                  </div>
                  {request.company && (
                    <div className="offer-details">
                      <div className="offer-header">
                        <span>Training Offer Details</span>
                        <button className="download-btn" type="button">
                          Download Offer Letter
                        </button>
                      </div>
                      <div className="offer-grid">
                        <div>
                          <p className="label">Company Name</p>
                          <p>{request.company.name}</p>
                        </div>
                        <div>
                          <p className="label">Company Supervisor</p>
                          <p>{request.company.supervisor}</p>
                        </div>
                        <div>
                          <p className="label">Start Date</p>
                          <p>{request.company.start}</p>
                        </div>
                        <div>
                          <p className="label">End Date</p>
                          <p>{request.company.end}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="actions">
                    <button className="reject" type="button">
                      Reject
                    </button>
                    <button className="approve" type="button">
                      Approve
                    </button>
                  </div>
                  <p className="submitted">Submitted: {request.submitted}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

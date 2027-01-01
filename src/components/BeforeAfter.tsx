/**
 * Before/after mock: a messy scanned page next to clean Markdown.
 * All sample text is invented for this demo. No real book or document is used.
 */
export function BeforeAfter() {
  return (
    <section className="section" id="example" aria-labelledby="example-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="example-title">See the difference</h2>
          <p>One messy scan on the left. The finished Markdown on the right.</p>
        </div>

        <div className="compare">
          <div className="panel scan-panel">
            <p className="panel-label">Before · scanned PDF</p>
            <div className="scan-paper" aria-hidden="true">
              <div className="scan-noise" />
              <div className="scan-stain" />
              <div className="scan-stamp">SCAN</div>

              <p className="scan-title">FIELD REPORT</p>
              <p className="scan-sub">CHAPTER 3 — FIELD NOTES</p>

              <div className="scan-lines">
                <span style={{ width: "96%" }} />
                <span style={{ width: "88%" }} />
                <span style={{ width: "92%" }} />
                <span style={{ width: "61%" }} />
              </div>

              <table className="scan-table">
                <thead>
                  <tr>
                    <th>Activity</th>
                    <th>People</th>
                    <th>Done</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Discussion</td>
                    <td>24</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Workshop</td>
                    <td>18</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Presentation</td>
                    <td>31</td>
                    <td>No</td>
                  </tr>
                </tbody>
              </table>

              <div className="scan-lines">
                <span style={{ width: "90%" }} />
                <span style={{ width: "84%" }} />
                <span style={{ width: "47%" }} />
              </div>

              <span className="scan-page">12</span>
            </div>
            <p className="panel-caption">
              Skewed, blurry and crooked. Copying the table takes forever.
            </p>
          </div>

          <div className="panel md-panel">
            <p className="panel-label">After · clean Markdown</p>
            <pre className="md-code">
              <code>
                <span className="tok-h"># Field Report</span>
                {"\n"}
                {"\n"}
                <span className="tok-h">## Summary</span>
                {"\n"}
                The activity ran well. Three teams{"\n"}
                joined the field workshop.{"\n"}
                {"\n"}
                <span className="tok-h">## Attendees</span>
                {"\n"}
                {"\n"}
                <span className="tok-muted">| Activity   | People | Done |</span>
                {"\n"}
                <span className="tok-muted">| ---------- | ------ | ---- |</span>
                {"\n"}
                | Discussion | 24     | Yes  |{"\n"}
                | Workshop   | 18     | Yes  |{"\n"}
                | Presentation | 31   | No   |{"\n"}
                {"\n"}
                <span className="tok-muted">&gt; Note: data was checked again.</span>
              </code>
            </pre>
            <p className="panel-caption">
              Real headings, real text, a real table. Ready to paste.
            </p>
          </div>
        </div>

        <p className="compare-note">
          Sample text is invented for this demo. Your files are not uploaded
          anywhere today.
        </p>
      </div>
    </section>
  );
}

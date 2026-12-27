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

              <p className="scan-title">LAPORAN KEGIATAN</p>
              <p className="scan-sub">BAB 3 — CATATAN LAPANGAN</p>

              <div className="scan-lines">
                <span style={{ width: "96%" }} />
                <span style={{ width: "88%" }} />
                <span style={{ width: "92%" }} />
                <span style={{ width: "61%" }} />
              </div>

              <table className="scan-table">
                <thead>
                  <tr>
                    <th>Kegiatan</th>
                    <th>Peserta</th>
                    <th>Selesai</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Diskusi</td>
                    <td>24</td>
                    <td>Ya</td>
                  </tr>
                  <tr>
                    <td>Lokakarya</td>
                    <td>18</td>
                    <td>Ya</td>
                  </tr>
                  <tr>
                    <td>Presentasi</td>
                    <td>31</td>
                    <td>Belum</td>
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
                <span className="tok-h"># Laporan Kegiatan</span>
                {"\n"}
                {"\n"}
                <span className="tok-h">## Ringkasan</span>
                {"\n"}
                Kegiatan berjalan lancar. Tiga tim{"\n"}
                mengikuti lokakarya di lapangan.{"\n"}
                {"\n"}
                <span className="tok-h">## Peserta</span>
                {"\n"}
                {"\n"}
                <span className="tok-muted">| Kegiatan   | Peserta | Selesai |</span>
                {"\n"}
                <span className="tok-muted">| ---------- | ------- | ------- |</span>
                {"\n"}
                | Diskusi    | 24      | Ya      |{"\n"}
                | Lokakarya  | 18      | Ya      |{"\n"}
                | Presentasi | 31      | Belum   |{"\n"}
                {"\n"}
                <span className="tok-muted">&gt; Catatan: data diperiksa ulang.</span>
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

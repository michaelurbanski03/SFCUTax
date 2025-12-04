'use client'
import React, { useState } from 'react'

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return [];
  const headers = lines[0].split(',').map(h => h.replace(/^"|"$/g,'').trim());
  return lines.slice(1).map(line => {
    const cols = line.split(',').map(c => c.replace(/^"|"$/g,'').trim());
    const obj = {};
    headers.forEach((h,i)=> obj[h]=cols[i] ?? '');
    return obj;
  });
}

export default function Page(){
  const [tab, setTab] = useState('home');
  const [customers, setCustomers] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  function handleFile(e, target){
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const parsed = parseCSV(text);
      if (target === 'customers') setCustomers(parsed);
      if (target === 'accounts') setAccounts(parsed);
      if (target === 'transactions') setTransactions(parsed);
    };
    reader.readAsText(file);
  }

  const totalBalance = accounts.reduce((s,a)=> s + (parseFloat(a.Balance || a.balance || 0) || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold">S</div>
          <div>
            <h1 className="text-lg font-semibold">SFCU Tax Consulting</h1>
            <p className="text-xs text-slate-500">Accurate. Secure. On time.</p>
          </div>
        </div>
        <nav className="flex gap-4 items-center">
          <button onClick={()=>setTab('home')} className={`text-sm ${tab==='home'?'font-semibold':''}`}>Home</button>
          <button onClick={()=>setTab('services')} className={`text-sm ${tab==='services'?'font-semibold':''}`}>Services</button>
          <button onClick={()=>setTab('portal')} className={`text-sm ${tab==='portal'?'font-semibold':''}`}>Client Portal</button>
          <a href="#contact" className="text-sm">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {tab === 'home' && (
          <section className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl font-extrabold">Tax services built for small businesses and individuals</h2>
              <p className="mt-4 text-slate-600">SFCU Tax Consulting offers bookkeeping review, tax prep, audit support, and strategic tax planning for businesses of all sizes.</p>

              <div className="mt-6 flex gap-3">
                <button onClick={()=>setTab('services')} className="px-4 py-2 bg-emerald-600 text-white rounded-md">Our services</button>
                <button onClick={()=>setTab('portal')} className="px-4 py-2 border rounded-md">Client portal</button>
              </div>

              <div className="mt-6 text-sm text-slate-600">
                <div>Phone: +1 (555) 444-1212</div>
                <div>Email: hello@sfcutax.com</div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-semibold">Snapshot</h3>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded">
                  <div className="text-xs text-slate-500">Total accounts</div>
                  <div className="text-xl font-bold">{accounts.length}</div>
                </div>
                <div className="p-4 bg-slate-50 rounded">
                  <div className="text-xs text-slate-500">Total balance</div>
                  <div className="text-xl font-bold">${totalBalance.toFixed(2)}</div>
                </div>
              </div>
              <div className="mt-4 text-xs text-slate-500">Tip: Upload CSVs in the Client Portal to populate these numbers.</div>
            </div>
          </section>
        )}

        {tab === 'services' && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold">Our Services</h3>
            <div className="mt-4 grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-semibold">Tax Preparation</h4>
                <p className="text-sm mt-2 text-slate-500">Individual & business returns, e-file, and state filings.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-semibold">Bookkeeping Review</h4>
                <p className="text-sm mt-2 text-slate-500">Account reconciliation, clean-up, and reports for tax readiness.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-semibold">Audit Support</h4>
                <p className="text-sm mt-2 text-slate-500">Documentation support and liaison with auditors.</p>
              </div>
            </div>
          </section>
        )}

        {tab === 'portal' && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold">Client Portal</h3>
            <p className="text-sm text-slate-500 mt-2">Upload CSV exports for Customers, Accounts, and Transactions. The parser expects simple CSVs with headers.</p>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded shadow-sm">
                <div className="text-xs text-slate-500">Customers CSV</div>
                <input type="file" accept=".csv" onChange={(e)=>handleFile(e,'customers')} className="mt-2" />
                <div className="mt-2 text-xs text-slate-500">Columns suggestion: id, Name, Email</div>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <div className="text-xs text-slate-500">Accounts CSV</div>
                <input type="file" accept=".csv" onChange={(e)=>handleFile(e,'accounts')} className="mt-2" />
                <div className="mt-2 text-xs text-slate-500">Columns suggestion: id, AccountName, Balance</div>
              </div>
              <div className="bg-white p-4 rounded shadow-sm">
                <div className="text-xs text-slate-500">Transactions CSV</div>
                <input type="file" accept=".csv" onChange={(e)=>handleFile(e,'transactions')} className="mt-2" />
                <div className="mt-2 text-xs text-slate-500">Columns suggestion: id, AccountId, Date, Description, Amount</div>
              </div>
            </div>

            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded shadow-sm col-span-1 md:col-span-1">
                <h4 className="font-semibold">Customers</h4>
                <div className="mt-2 text-sm text-slate-600 max-h-48 overflow-auto">
                  {customers.length===0 ? <div className="text-xs text-slate-400">No customers loaded.</div> : (
                    <table className="w-full text-sm">
                      <thead className="text-xs text-slate-500">
                        <tr>{Object.keys(customers[0]).slice(0,4).map(h=> <th key={h} className="text-left pr-2">{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {customers.slice(0,20).map((c,i)=> (
                          <tr key={i} className="border-t"><td className="py-1">{c[Object.keys(c)[0]]}</td><td className="py-1">{c[Object.keys(c)[1]]}</td><td className="py-1">{c[Object.keys(c)[2]]}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow-sm">
                <h4 className="font-semibold">Accounts</h4>
                <div className="mt-2 text-sm text-slate-600 max-h-48 overflow-auto">
                  {accounts.length===0 ? <div className="text-xs text-slate-400">No accounts loaded.</div> : (
                    <table className="w-full text-sm">
                      <thead className="text-xs text-slate-500"><tr>{Object.keys(accounts[0]).slice(0,3).map(h=> <th key={h} className="text-left pr-2">{h}</th>)}</tr></thead>
                      <tbody>
                        {accounts.slice(0,20).map((a,i)=> (
                          <tr key={i} className="border-t"><td className="py-1">{a[Object.keys(a)[0]]}</td><td className="py-1">{a[Object.keys(a)[1]]}</td><td className="py-1">{a.Balance || a.balance || ''}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              <div className="bg-white p-4 rounded shadow-sm">
                <h4 className="font-semibold">Recent Transactions</h4>
                <div className="mt-2 text-sm text-slate-600 max-h-48 overflow-auto">
                  {transactions.length===0 ? <div className="text-xs text-slate-400">No transactions loaded.</div> : (
                    <table className="w-full text-sm">
                      <thead className="text-xs text-slate-500"><tr>{Object.keys(transactions[0]).slice(0,4).map(h=> <th key={h} className="text-left pr-2">{h}</th>)}</tr></thead>
                      <tbody>
                        {transactions.slice(0,50).map((t,i)=> (
                          <tr key={i} className="border-t"><td className="py-1">{t.Date||t.date||''}</td><td className="py-1">{t.Description||t.description||''}</td><td className="py-1">{t.Amount||t.amount||''}</td></tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 text-xs text-slate-500">If you have an Access (.accdb) file, export the tables to CSV and upload them here. See the instructions below.</div>

            <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-200 p-4 text-sm">
              <strong>How to export from Access:</strong>
              <ol className="list-decimal ml-6 mt-2">
                <li>Open Access, right-click the table &gt; Export &gt; Text File, choose CSV.</li>
                <li>Repeat for Customers, Accounts, Transactions.</li>
                <li>Upload those CSVs in this portal.
                </li>
              </ol>
            </div>
          </section>
        )}

        <section id="contact" className="mt-12">
          <h3 className="text-xl font-bold">Contact</h3>
          <p className="text-sm text-slate-600 mt-2">Email us at hello@sfcutax.com or call +1 (555) 444-1212</p>
        </section>

        <footer className="mt-20 border-t pt-8 pb-12 text-sm text-slate-500 text-center">© {new Date().getFullYear()} SFCU Tax Consulting</footer>
      </main>
    </div>
  );
}

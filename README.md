PUYUHKU
Quail egg sales, feed expense, and farm stock tracker synced to Google Sheets.

FEATURES
Dashboard
Tracks Total Revenue, Total Expenses, Net Profit, Total Transactions, a 7-day revenue bar chart, and an expense donut chart.

Multi-Unit Egg Sales
Supports Kg, Tray, and Butir inputs. Calculates totals and deducts egg stock automatically (1 Tray = 90 Butir, 1 Kg = 90 Butir default, adjustable from 80 to 100).

Stock Sync
Adds Kg to feed stock when you record a feed purchase. Includes manual forms for egg harvests and daily feed usage.

Data Tools
Provides search, category filters, sorting, and CSV export.

Access Control
Verifies logins with SHA-256 password hashes in Google Sheets. Lets Admins add accounts from Settings. Includes a local Demo Mode.

TECH STACK
Frontend: HTML, CSS, JavaScript
API: Google Apps Script
Database: Google Sheets

SPREADSHEET STRUCTURE
Users: Account credentials, names, and roles
Transaksi: All income and expense records
Stok: Egg stock in Butir and feed stock in Kg

SETUP
1.Create a new Google Sheet.
2.Open Extensions, select Apps Script, paste Code.gs, and save.
3.Run setupInitialSheets to generate the three tabs and the default admin account.
4.Click Deploy, choose New deployment, and select Web app.
5.Set Execute as to Me and Who has access to Anyone, then deploy.
6.Paste the Web App URL into your frontend code.

Open index.html locally or host it on GitHub Pages or Vercel.

Replace the default admin password right after your first login.

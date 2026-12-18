# Inventory Tracker Pro

A SaaS-style inventory management app: Dashboard, Inventory, Sales, Reports and Settings.
Built with React 18, TypeScript, Tailwind CSS, Recharts, Lucide icons and Supabase.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # unit tests for the calculations
npm run build      # production build in dist/
```

With no configuration the app runs in **local mode**: data is stored in your browser (localStorage), seeded with clearly
labelled sample data. Nothing is hard-coded; every number is calculated from the stored products and sales.

## Connect Supabase (cloud database + accounts)

1. Create a free project at https://supabase.com.
2. Open **SQL Editor → New query**, paste the contents of `supabase/schema.sql`, and click **Run**.
   This creates `products`, `sales`, `sale_items`, `categories`, `suppliers` and `business_settings`, with constraints,
   Row Level Security (each user can only read/write rows where `owner_id = auth.uid()`), and an atomic `record_sale()` function
   that locks the product row, refuses to oversell, snapshots price and cost, and deducts stock.
3. Open **Project Settings → API**, copy the *Project URL* and the *anon public* key.
4. Copy `.env.example` to `.env` and fill in both values:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
5. Restart `npm run dev`. The app now shows a sign-in screen; create an account (confirm the email if your project requires it).
   Use **Settings → Load sample data** to try the demo products.

The anon key is safe to ship to the browser because Row Level Security enforces per-user access. Never put the `service_role` key in `.env`.

## How the automation works

- Status is derived from quantity: **Out of Stock** at 0, **Low Stock** at or below the minimum, otherwise **In Stock**.
- Recording a sale snapshots the product's current price and cost, computes revenue/cost/profit, blocks quantities above stock, and deducts inventory.
- Alerts: dashboard banner, notification bell, highlighted out-of-stock rows, and a Reorder list (Reports page) with CSV export. Orders are never placed automatically.
- Inventory Value = Qty × Cost; Potential Revenue = Qty × Price; Potential Profit = Qty × (Price − Cost).

## Limitations

- Stock Value Trend is **reconstructed** from current stock plus recorded sales (month-end value at cost). Manual quantity edits and
  restocks aren't recorded as history, so older months can be off if you've adjusted stock by hand.
- One product per sale line (reuse an Order ID to group several lines into one order).
- Product images are resized to ~240px and stored inline (data URLs), which suits small catalogs; use Supabase Storage for large ones.
- USD only. Local mode is per-browser and per-device.
- Not tested against a live Supabase project in this build environment (no credentials available); the SQL and client code are written to
  the Supabase API but you should run through add / sell / delete once after setup.

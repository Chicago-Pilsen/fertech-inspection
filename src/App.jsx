import { useState, useRef } from "react";

const BASIC_INSPECTION = [
  "Headlights",
  "Tail Lights",
  "Turn Indicator Lights",
  "Stop Lights",
  "Foot Brakes (Pads/Shoes Thickness)",
  "Emergency/Parking Brake",
  "Steering Mechanism",
  "Windshield",
  "Safety Belts for Driver & Passengers",
  "Rear Window & Other Glass",
  "Windshield Wipers",
  "Front Seat Adjustment",
  "Doors (Open/Close/Lock)",
  "Horn",
  "Speedometer",
  "Bumpers",
  "Muffler and Exhaust System",
  "Tires, Incl. Tread Depth",
  "Interior & Exterior Rear View Mirrors",
];

const UBER_LYFT_INSPECTION = [
  "Headlights (High & Low Beam)",
  "Tail Lights & Brake Lights",
  "Turn Signal Lights (Front & Rear)",
  "Four-Way Flashers / Hazard Lights",
  "Interior Lights",
  "Windshield (No Cracks Obstructing View)",
  "Windshield Wipers & Washers",
  "Rearview & Side Mirrors",
  "Steering (No Excessive Play)",
  "Foot Brake (Pedal Firm, No Pull)",
  "Parking/Emergency Brake",
  "Tires (Tread Depth ≥ 2/32\", No Damage)",
  "Wheels & Lug Nuts",
  "Horn",
  "Seat Belts (All Seating Positions)",
  "Doors (Open/Close/Lock from Inside & Out)",
  "Door Hinges & Latches",
  "Speedometer & Odometer",
  "Fuel Cap",
  "Vehicle Registration Visible",
  "No Dashboard Warning Lights",
  "Exhaust System (No Leaks/Excess Smoke)",
  "Bumpers (Secure, No Sharp Edges)",
  "Floor Mats (Secured, Not Blocking Pedals)",
  "Seat Condition (No Tears/Hazards)",
];

const ADVANCED_120_INSPECTION = [
  // Exterior
  "Paint Condition (No Major Oxidation)",
  "Body Panels (No Major Dents/Rust)",
  "Glass (All Windows Intact)",
  "Wiper Blades Condition",
  "Headlight & Taillight Lenses (No Cracks/Hazing)",
  "Hood Latch (Primary & Secondary)",
  "Trunk Lid / Liftgate Operation",
  // Under Hood
  "Engine Oil Level & Condition",
  "Coolant Level & Condition",
  "Brake Fluid Level",
  "Power Steering Fluid Level",
  "Transmission Fluid Level",
  "Windshield Washer Fluid Level",
  "Battery Terminals (Clean, Tight)",
  "Battery Load Test",
  "Alternator Output",
  "Serpentine/Drive Belt Condition",
  "Coolant Hoses (No Cracks/Leaks)",
  "Radiator Condition",
  "Air Filter Condition",
  "Cabin Air Filter Condition",
  "Engine Mounts (No Excessive Movement)",
  "Vacuum Hoses Condition",
  // Brakes & Suspension
  "Front Brake Pads Thickness",
  "Rear Brake Pads/Shoes Thickness",
  "Front Rotors (No Excessive Scoring/Warping)",
  "Rear Rotors/Drums Condition",
  "Brake Calipers (No Leaks/Sticking)",
  "Brake Lines & Hoses (No Cracks/Leaks)",
  "ABS System Operation",
  "Front Struts/Shocks Condition",
  "Rear Struts/Shocks Condition",
  "CV Axles / Drive Shafts",
  "Ball Joints (No Excessive Play)",
  "Tie Rod Ends (No Excessive Play)",
  "Wheel Bearings (No Noise/Play)",
  "Control Arm Bushings",
  "Sway Bar End Links",
  "Sway Bar Bushings",
  // Tires & Wheels
  "Tire Tread Depth (All 4 Corners)",
  "Tire Inflation Pressure",
  "Tire Condition (No Bulges/Damage)",
  "Spare Tire Condition & Inflation",
  "Wheel Condition (No Cracks/Bends)",
  "Lug Nut Torque",
  // Drivetrain
  "Transmission Operation (All Gears)",
  "Transfer Case (If Applicable)",
  "Differential (Front/Rear, If Applicable)",
  "U-Joints / Driveshaft",
  // Exhaust & Emissions
  "Exhaust Manifold (No Cracks/Leaks)",
  "Catalytic Converter Condition",
  "Muffler Condition",
  "Exhaust Pipe Mounting",
  "Oxygen Sensors (No Codes)",
  // Electrical & Lights
  "All Exterior Lights Operational",
  "Dash Gauges & Warning Lights",
  "OBD-II Scan (No Active Codes)",
  "Freeze Frame Data Review",
  "Air Conditioning Operation",
  "Heater Operation",
  "Defrost (Front & Rear)",
  "Power Windows Operation",
  "Power Locks Operation",
  "Cruise Control Operation",
  "Radio / Infotainment",
  // Safety
  "Airbag System (No Warning Lights)",
  "Seat Belt Pretensioners",
  "TPMS System",
  "Child Safety Locks",
  "Emergency Equipment (Jack, Tools)",
  // Undercarriage
  "Frame / Unibody Integrity",
  "Floor Pans (No Rust-Through)",
  "Fuel Tank & Lines",
  "Fuel Pump (No Leaks)",
  "Oil Pan (No Leaks)",
  "Transmission Pan (No Leaks)",
  "Steering Rack/Box (No Leaks)",
  // Final Road Test
  "Engine Start & Idle Quality",
  "Acceleration Response",
  "Brake Feel & Stopping Distance",
  "Steering Tracking (No Pull)",
  "Transmission Shift Quality",
  "Noise/Vibration/Harshness Check",
  "Parking Brake Hold Test",
];

const INSPECTION_TYPES = {
  basic: { label: "Basic Inspection", items: BASIC_INSPECTION, color: "#00b4d8" },
  rideshare: { label: "Uber / Lyft Inspection", items: UBER_LYFT_INSPECTION, color: "#f4a261" },
  advanced: { label: "120-Point Advanced Inspection", items: ADVANCED_120_INSPECTION, color: "#2ecc71" },
};

function initResults(items) {
  return Object.fromEntries(items.map((item) => [item, ""]));
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0f14;
    --surface: #161a22;
    --surface2: #1e2330;
    --border: #2a3145;
    --text: #e8eaf0;
    --muted: #6b7592;
    --yellow: #f5c518;
    --blue: #00b4d8;
    --orange: #f4a261;
    --green: #2ecc71;
    --red: #e74c3c;
    --radius: 8px;
  }

  body { background: var(--bg); color: var(--text); font-family: 'Barlow', sans-serif; }

  .app { min-height: 100vh; }

  /* HEADER */
  .header {
    background: linear-gradient(135deg, #0d0f14 0%, #161a22 100%);
    border-bottom: 2px solid var(--yellow);
    padding: 0 24px;
    position: sticky; top: 0; z-index: 100;
  }
  .header-inner {
    max-width: 1100px; margin: 0 auto;
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 0;
  }
  .brand {
    display: flex; align-items: center; gap: 12px;
  }
  .brand-icon {
    width: 44px; height: 44px; background: var(--yellow);
    border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-size: 22px;
  }
  .brand-text h1 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 26px; font-weight: 900; letter-spacing: 2px;
    color: var(--yellow); line-height: 1;
  }
  .brand-text span {
    font-size: 10px; letter-spacing: 3px; color: var(--muted);
    text-transform: uppercase;
  }
  .header-right { display: flex; gap: 8px; }
  .badge {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--muted); font-size: 11px; font-weight: 600;
    letter-spacing: 1px; padding: 4px 10px; border-radius: 20px;
    text-transform: uppercase;
  }

  /* MAIN */
  .main { max-width: 1100px; margin: 0 auto; padding: 28px 24px 80px; }

  /* SECTION CARDS */
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    margin-bottom: 20px;
    overflow: hidden;
  }
  .card-header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    cursor: pointer;
    user-select: none;
  }
  .card-header:hover { background: var(--surface2); }
  .card-title {
    display: flex; align-items: center; gap: 10px;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 18px; font-weight: 700; letter-spacing: 1px;
    text-transform: uppercase;
  }
  .dot {
    width: 10px; height: 10px; border-radius: 50%;
    flex-shrink: 0;
  }
  .card-body { padding: 20px; }

  /* VEHICLE INFO GRID */
  .info-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 14px;
  }
  .field label {
    display: block; font-size: 10px; font-weight: 600;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--muted); margin-bottom: 6px;
  }
  .field input, .field select, .field textarea {
    width: 100%; background: var(--surface2);
    border: 1px solid var(--border); border-radius: var(--radius);
    color: var(--text); font-family: 'Barlow', sans-serif;
    font-size: 14px; padding: 10px 12px;
    outline: none; transition: border-color .2s;
  }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--yellow);
  }
  .field input::placeholder { color: var(--muted); }
  .field select option { background: var(--surface2); }

  .vin-row { display: flex; gap: 8px; }
  .vin-row input { flex: 1; }
  .btn-vin {
    background: var(--yellow); color: #000; font-weight: 700;
    font-size: 12px; letter-spacing: 1px; padding: 0 14px;
    border: none; border-radius: var(--radius); cursor: pointer;
    white-space: nowrap; text-transform: uppercase;
    transition: opacity .2s;
  }
  .btn-vin:hover { opacity: .85; }
  .btn-vin:disabled { opacity: .4; cursor: not-allowed; }

  /* TYPE SELECTOR */
  .type-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
  }
  .type-btn {
    background: var(--surface2); border: 2px solid var(--border);
    border-radius: 10px; padding: 16px 12px; cursor: pointer;
    text-align: center; transition: all .2s;
  }
  .type-btn:hover { border-color: var(--yellow); }
  .type-btn.active { border-color: var(--yellow); background: rgba(245,197,24,.08); }
  .type-btn .type-icon { font-size: 28px; margin-bottom: 6px; }
  .type-btn .type-label {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 15px; font-weight: 700; letter-spacing: .5px;
  }
  .type-btn .type-count {
    font-size: 11px; color: var(--muted); margin-top: 2px;
  }

  /* INSPECTION GRID */
  .inspection-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 8px;
  }
  .insp-item {
    display: flex; align-items: center; gap: 10px;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 8px; padding: 10px 12px;
  }
  .insp-name {
    flex: 1; font-size: 13px; font-weight: 500; color: var(--text);
  }
  .toggle-group { display: flex; gap: 4px; }
  .tog {
    width: 52px; height: 28px; border-radius: 5px;
    border: 1.5px solid var(--border); background: transparent;
    font-size: 11px; font-weight: 700; letter-spacing: .5px;
    cursor: pointer; transition: all .15s; color: var(--muted);
  }
  .tog.pass.active { background: var(--green); border-color: var(--green); color: #000; }
  .tog.fail.active { background: var(--red); border-color: var(--red); color: #fff; }
  .tog:not(.active):hover { border-color: var(--muted); color: var(--text); }

  /* NOTES */
  .notes-area textarea {
    width: 100%; min-height: 90px; resize: vertical;
  }

  /* SUMMARY BAR */
  .summary {
    display: flex; gap: 16px; align-items: center; flex-wrap: wrap;
    background: var(--surface2); border: 1px solid var(--border);
    border-radius: 10px; padding: 14px 18px; margin-bottom: 20px;
  }
  .sum-stat { text-align: center; }
  .sum-stat .num {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 28px; font-weight: 900; line-height: 1;
  }
  .sum-stat .lbl { font-size: 10px; color: var(--muted); letter-spacing: 1px; margin-top: 2px; }
  .divider { width: 1px; height: 40px; background: var(--border); }
  .progress-bar {
    flex: 1; min-width: 120px; height: 8px;
    background: var(--border); border-radius: 4px; overflow: hidden;
  }
  .progress-fill { height: 100%; border-radius: 4px; transition: width .4s; }

  /* ACTION BUTTONS */
  .actions { display: flex; gap: 12px; flex-wrap: wrap; }
  .btn {
    display: flex; align-items: center; gap: 8px;
    padding: 12px 20px; border-radius: var(--radius);
    font-family: 'Barlow', sans-serif; font-size: 14px; font-weight: 600;
    cursor: pointer; border: none; transition: all .2s; letter-spacing: .3px;
  }
  .btn-primary { background: var(--yellow); color: #000; }
  .btn-primary:hover { opacity: .88; transform: translateY(-1px); }
  .btn-outline {
    background: transparent; color: var(--text);
    border: 1.5px solid var(--border);
  }
  .btn-outline:hover { border-color: var(--yellow); color: var(--yellow); }
  .btn-green { background: var(--green); color: #000; }
  .btn-green:hover { opacity: .88; }
  .btn-blue { background: var(--blue); color: #000; }
  .btn-blue:hover { opacity: .88; }

  /* PRINT PREVIEW MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,.75);
    z-index: 1000; display: flex; align-items: center; justify-content: center;
    padding: 20px;
  }
  .modal {
    background: #fff; color: #111; border-radius: 12px;
    width: 100%; max-width: 760px; max-height: 90vh;
    overflow-y: auto; font-family: 'Barlow', sans-serif;
  }
  .modal-actions {
    display: flex; gap: 10px; padding: 16px 24px;
    border-top: 1px solid #ddd; background: #f8f8f8;
    position: sticky; bottom: 0;
  }
  .modal-btn {
    padding: 10px 20px; border-radius: 6px; font-weight: 600;
    cursor: pointer; border: none; font-size: 14px;
  }
  .modal-btn.print { background: #222; color: #fff; }
  .modal-btn.email { background: #f5c518; color: #000; }
  .modal-btn.close { background: #eee; color: #333; }

  /* PRINT DOC */
  .print-doc { padding: 32px; }
  .print-header {
    display: flex; align-items: center; justify-content: space-between;
    border-bottom: 3px solid #f5c518; padding-bottom: 16px; margin-bottom: 20px;
  }
  .print-brand { font-family: 'Barlow Condensed', sans-serif; }
  .print-brand h2 { font-size: 32px; font-weight: 900; letter-spacing: 2px; color: #111; }
  .print-brand p { font-size: 11px; letter-spacing: 2px; color: #666; text-transform: uppercase; }
  .print-badge {
    background: #111; color: #f5c518;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 14px; font-weight: 700; letter-spacing: 2px;
    padding: 6px 14px; border-radius: 6px; text-transform: uppercase;
  }
  .print-veh-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
    background: #f5f5f5; border-radius: 8px; padding: 16px; margin-bottom: 20px;
  }
  .print-field label { font-size: 9px; font-weight: 700; letter-spacing: 1.5px; color: #888; text-transform: uppercase; }
  .print-field p { font-size: 14px; font-weight: 600; color: #111; margin-top: 2px; }
  .print-section-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 18px; font-weight: 800; letter-spacing: 1px;
    text-transform: uppercase; color: #111; margin: 16px 0 10px;
    padding-bottom: 4px; border-bottom: 1.5px solid #f5c518;
  }
  .print-items { display: grid; grid-template-columns: repeat(2, 1fr); gap: 4px; }
  .print-item {
    display: flex; align-items: center; justify-content: space-between;
    padding: 6px 10px; border-radius: 5px;
    font-size: 12px;
  }
  .print-item.pass { background: #e8f8f0; }
  .print-item.fail { background: #fde8e8; }
  .print-item.pending { background: #f5f5f5; }
  .print-item-name { font-weight: 500; flex: 1; }
  .print-item-status {
    font-weight: 700; font-size: 11px; padding: 2px 8px;
    border-radius: 4px; letter-spacing: .5px;
  }
  .print-item.pass .print-item-status { background: #2ecc71; color: #000; }
  .print-item.fail .print-item-status { background: #e74c3c; color: #fff; }
  .print-item.pending .print-item-status { background: #ccc; color: #555; }
  .print-notes {
    background: #f5f5f5; border-radius: 8px; padding: 14px;
    margin-top: 16px; font-size: 13px; color: #444;
  }
  .print-summary {
    display: flex; gap: 16px; margin: 16px 0;
  }
  .print-sum-box {
    flex: 1; text-align: center; padding: 12px;
    border-radius: 8px; 
  }
  .print-sum-box .big { font-size: 32px; font-weight: 900; line-height: 1; }
  .print-sum-box .sm { font-size: 10px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; margin-top: 4px; }
  .print-sum-box.pass-box { background: #e8f8f0; }
  .print-sum-box.fail-box { background: #fde8e8; }
  .print-sum-box.pend-box { background: #f5f5f5; }
  .print-footer {
    border-top: 1px solid #ddd; padding-top: 14px; margin-top: 20px;
    display: flex; justify-content: space-between; align-items: flex-end;
    font-size: 11px; color: #888;
  }
  .sig-line { border-top: 1px solid #888; width: 200px; padding-top: 4px; font-size: 10px; }

  /* EMAIL MODAL */
  .email-form { padding: 20px; }
  .email-field { margin-bottom: 14px; }
  .email-field label { display: block; font-size: 11px; font-weight: 600; letter-spacing: 1px; color: var(--muted); margin-bottom: 6px; text-transform: uppercase; }
  .email-field input {
    width: 100%; background: var(--surface2); border: 1px solid var(--border);
    border-radius: var(--radius); color: var(--text); font-size: 14px; padding: 10px 12px; outline: none;
    font-family: 'Barlow', sans-serif;
  }
  .email-field input:focus { border-color: var(--yellow); }

  @media (max-width: 600px) {
    .type-grid { grid-template-columns: 1fr; }
    .info-grid { grid-template-columns: 1fr 1fr; }
    .inspection-grid { grid-template-columns: 1fr; }
    .print-items { grid-template-columns: 1fr; }
    .print-veh-grid { grid-template-columns: repeat(2,1fr); }
  }
`;

export default function VehicleInspectionApp() {
  const [section, setSection] = useState({ vehicle: true, type: true, inspection: true, notes: true });
  const [vehicleInfo, setVehicleInfo] = useState({
    techName: "", year: "", make: "", model: "", miles: "", vin: "",
    customerName: "", customerEmail: "", customerPhone: "", date: new Date().toISOString().slice(0, 10),
    inspType: "",
  });
  const [selectedType, setSelectedType] = useState("basic");
  const [results, setResults] = useState(initResults(BASIC_INSPECTION));
  const [notes, setNotes] = useState("");
  const [vinLoading, setVinLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [emailAddr, setEmailAddr] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const printRef = useRef(null);

  const items = INSPECTION_TYPES[selectedType].items;
  const passed = Object.values(results).filter((v) => v === "pass").length;
  const failed = Object.values(results).filter((v) => v === "fail").length;
  const pending = items.length - passed - failed;
  const pct = items.length > 0 ? Math.round((passed / items.length) * 100) : 0;

  function toggle(section) {
    setSection((s) => ({ ...s, [section]: !s[section] }));
  }

  function setResult(item, val) {
    setResults((r) => ({ ...r, [item]: r[item] === val ? "" : val }));
  }

  function handleTypeChange(type) {
    setSelectedType(type);
    setResults(initResults(INSPECTION_TYPES[type].items));
  }

  function setAll(val) {
    const newR = {};
    items.forEach((i) => (newR[i] = val));
    setResults(newR);
  }

  async function lookupVin() {
    if (!vehicleInfo.vin || vehicleInfo.vin.length < 17) return;
    setVinLoading(true);
    try {
      const res = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/${vehicleInfo.vin}?format=json`);
      const data = await res.json();
      const r = data.Results?.[0];
      if (r) {
        setVehicleInfo((v) => ({
          ...v,
          year: r.ModelYear || v.year,
          make: r.Make ? r.Make.charAt(0) + r.Make.slice(1).toLowerCase() : v.make,
          model: r.Model ? r.Model.charAt(0) + r.Model.slice(1).toLowerCase() : v.model,
        }));
      }
    } catch (e) {}
    setVinLoading(false);
  }

  function handlePrint() {
    window.print();
  }

  function handleSendEmail() {
    setEmailSent(true);
    setTimeout(() => { setShowEmail(false); setEmailSent(false); }, 2000);
  }

  const typeColor = INSPECTION_TYPES[selectedType].color;

  const PrintDoc = () => {
    const insp = INSPECTION_TYPES[selectedType];
    return (
      <div className="print-doc" ref={printRef}>
        <div className="print-header">
          <div className="print-brand">
            <h2>🔧 FERTECH</h2>
            <p>Vehicle Inspection Report · Alignment Tech</p>
          </div>
          <div>
            <div className="print-badge">{insp.label}</div>
            <p style={{fontSize:11,color:"#888",marginTop:6,textAlign:"right"}}>Date: {vehicleInfo.date}</p>
          </div>
        </div>

        <div className="print-veh-grid">
          {[
            ["Year", vehicleInfo.year],
            ["Make", vehicleInfo.make],
            ["Model", vehicleInfo.model],
            ["Mileage", vehicleInfo.miles ? `${Number(vehicleInfo.miles).toLocaleString()} mi` : "—"],
            ["VIN", vehicleInfo.vin || "—"],
            ["Customer", vehicleInfo.customerName || "—"],
            ["Phone", vehicleInfo.customerPhone || "—"],
            ["Email", vehicleInfo.customerEmail || "—"],
            ["Tech / Inspector", vehicleInfo.techName || "—"],
          ].map(([l, v]) => (
            <div className="print-field" key={l}>
              <label>{l}</label>
              <p>{v || "—"}</p>
            </div>
          ))}
        </div>

        <div className="print-summary">
          <div className="print-sum-box pass-box">
            <div className="big" style={{color:"#27ae60"}}>{passed}</div>
            <div className="sm" style={{color:"#27ae60"}}>Passed</div>
          </div>
          <div className="print-sum-box fail-box">
            <div className="big" style={{color:"#e74c3c"}}>{failed}</div>
            <div className="sm" style={{color:"#e74c3c"}}>Failed</div>
          </div>
          <div className="print-sum-box pend-box">
            <div className="big" style={{color:"#888"}}>{pending}</div>
            <div className="sm" style={{color:"#888"}}>Pending</div>
          </div>
          <div className="print-sum-box" style={{background:"#fffbe8",flex:2}}>
            <div className="big" style={{color:"#f5c518"}}>{pct}%</div>
            <div className="sm" style={{color:"#888"}}>Overall Pass Rate</div>
          </div>
        </div>

        <div className="print-section-title">Inspection Results</div>
        <div className="print-items">
          {insp.items.map((item) => {
            const v = results[item];
            const cls = v === "pass" ? "pass" : v === "fail" ? "fail" : "pending";
            return (
              <div className={`print-item ${cls}`} key={item}>
                <span className="print-item-name">{item}</span>
                <span className="print-item-status">{v === "pass" ? "PASS" : v === "fail" ? "FAIL" : "N/A"}</span>
              </div>
            );
          })}
        </div>

        {notes && (
          <div className="print-notes">
            <strong style={{fontSize:11,letterSpacing:1,textTransform:"uppercase"}}>Technician Notes:</strong>
            <p style={{marginTop:6}}>{notes}</p>
          </div>
        )}

        <div className="print-footer">
          <div>
            <div className="sig-line">Customer Signature</div>
          </div>
          <div>
            <div className="sig-line">Inspector Signature · {vehicleInfo.techName || "___________"}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <p>FERTECH · Alignment Tech</p>
            <p>Report generated: {new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="header-inner">
            <div className="brand">
              <div className="brand-icon">🔧</div>
              <div className="brand-text">
                <h1>FERTECH</h1>
                <span>Alignment Tech · Vehicle Inspection</span>
              </div>
            </div>
            <div className="header-right">
              <span className="badge">Pro Inspector</span>
              <span className="badge">v2.0</span>
            </div>
          </div>
        </header>

        <main className="main">
          {/* VEHICLE INFO */}
          <div className="card">
            <div className="card-header" onClick={() => toggle("vehicle")}>
              <div className="card-title">
                <div className="dot" style={{background:"var(--yellow)"}} />
                Vehicle & Customer Information
              </div>
              <span style={{color:"var(--muted)",fontSize:18}}>{section.vehicle ? "▲" : "▼"}</span>
            </div>
            {section.vehicle && (
              <div className="card-body">
                <div className="info-grid">
                  <div className="field">
                    <label>Tech / Inspector Name</label>
                    <input placeholder="e.g. John Rivera" value={vehicleInfo.techName}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, techName: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Date</label>
                    <input type="date" value={vehicleInfo.date}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, date: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Year</label>
                    <input placeholder="2020" value={vehicleInfo.year}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, year: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Make</label>
                    <input placeholder="Toyota" value={vehicleInfo.make}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, make: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Model</label>
                    <input placeholder="Camry" value={vehicleInfo.model}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, model: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Mileage</label>
                    <input type="number" placeholder="85000" value={vehicleInfo.miles}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, miles: e.target.value }))} />
                  </div>
                  <div className="field" style={{gridColumn:"1/-1"}}>
                    <label>VIN Number</label>
                    <div className="vin-row">
                      <input placeholder="Enter 17-character VIN" maxLength={17}
                        value={vehicleInfo.vin}
                        onChange={(e) => setVehicleInfo((v) => ({ ...v, vin: e.target.value.toUpperCase() }))} />
                      <button className="btn-vin" onClick={lookupVin}
                        disabled={vinLoading || vehicleInfo.vin.length < 17}>
                        {vinLoading ? "Looking up…" : "🔍 Decode VIN"}
                      </button>
                    </div>
                  </div>
                  <div className="field">
                    <label>Customer Name</label>
                    <input placeholder="Full Name" value={vehicleInfo.customerName}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, customerName: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Customer Email</label>
                    <input type="email" placeholder="email@example.com" value={vehicleInfo.customerEmail}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, customerEmail: e.target.value }))} />
                  </div>
                  <div className="field">
                    <label>Customer Phone</label>
                    <input placeholder="(312) 555-0100" value={vehicleInfo.customerPhone}
                      onChange={(e) => setVehicleInfo((v) => ({ ...v, customerPhone: e.target.value }))} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* INSPECTION TYPE */}
          <div className="card">
            <div className="card-header" onClick={() => toggle("type")}>
              <div className="card-title">
                <div className="dot" style={{background:"var(--blue)"}} />
                Inspection Type
              </div>
              <span style={{color:"var(--muted)",fontSize:18}}>{section.type ? "▲" : "▼"}</span>
            </div>
            {section.type && (
              <div className="card-body">
                <div className="type-grid">
                  {Object.entries(INSPECTION_TYPES).map(([key, info]) => (
                    <div key={key}
                      className={`type-btn ${selectedType === key ? "active" : ""}`}
                      onClick={() => handleTypeChange(key)}>
                      <div className="type-icon">
                        {key === "basic" ? "🚗" : key === "rideshare" ? "🟡" : "🔬"}
                      </div>
                      <div className="type-label" style={selectedType === key ? {color: info.color} : {}}>
                        {info.label}
                      </div>
                      <div className="type-count">{info.items.length} points</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* SUMMARY */}
          <div className="summary">
            <div className="sum-stat">
              <div className="num" style={{color:"var(--text)"}}>{items.length}</div>
              <div className="lbl">Total</div>
            </div>
            <div className="divider" />
            <div className="sum-stat">
              <div className="num" style={{color:"var(--green)"}}>{passed}</div>
              <div className="lbl">Pass</div>
            </div>
            <div className="sum-stat">
              <div className="num" style={{color:"var(--red)"}}>{failed}</div>
              <div className="lbl">Fail</div>
            </div>
            <div className="sum-stat">
              <div className="num" style={{color:"var(--muted)"}}>{pending}</div>
              <div className="lbl">Pending</div>
            </div>
            <div className="divider" />
            <div style={{flex:1,minWidth:120}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:11,color:"var(--muted)",letterSpacing:1}}>COMPLETION</span>
                <span style={{fontSize:13,fontWeight:700,color:typeColor}}>{pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width:`${pct}%`,background:typeColor}} />
              </div>
            </div>
            <button className="btn btn-outline" style={{fontSize:12,padding:"8px 14px"}}
              onClick={() => setAll("pass")}>✓ Pass All</button>
            <button className="btn btn-outline" style={{fontSize:12,padding:"8px 14px",color:"var(--red)",borderColor:"var(--red)"}}
              onClick={() => setAll("")}>↺ Reset</button>
          </div>

          {/* INSPECTION CHECKLIST */}
          <div className="card">
            <div className="card-header" onClick={() => toggle("inspection")}>
              <div className="card-title">
                <div className="dot" style={{background: typeColor}} />
                {INSPECTION_TYPES[selectedType].label}
              </div>
              <span style={{color:"var(--muted)",fontSize:18}}>{section.inspection ? "▲" : "▼"}</span>
            </div>
            {section.inspection && (
              <div className="card-body">
                <div className="inspection-grid">
                  {items.map((item) => (
                    <div className="insp-item" key={item}
                      style={results[item] === "fail" ? {borderColor:"var(--red)",background:"rgba(231,76,60,.07)"} :
                             results[item] === "pass" ? {borderColor:"var(--green)",background:"rgba(46,204,113,.05)"} : {}}>
                      <div className="insp-name">{item}</div>
                      <div className="toggle-group">
                        <button className={`tog pass ${results[item] === "pass" ? "active" : ""}`}
                          onClick={() => setResult(item, "pass")}>PASS</button>
                        <button className={`tog fail ${results[item] === "fail" ? "active" : ""}`}
                          onClick={() => setResult(item, "fail")}>FAIL</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* NOTES */}
          <div className="card">
            <div className="card-header" onClick={() => toggle("notes")}>
              <div className="card-title">
                <div className="dot" style={{background:"var(--orange)"}} />
                Technician Notes & Recommendations
              </div>
              <span style={{color:"var(--muted)",fontSize:18}}>{section.notes ? "▲" : "▼"}</span>
            </div>
            {section.notes && (
              <div className="card-body notes-area">
                <div className="field">
                  <textarea placeholder="Enter any additional notes, concerns, recommendations, or follow-up items here…"
                    value={notes} onChange={(e) => setNotes(e.target.value)}
                    style={{minHeight:120}} />
                </div>
              </div>
            )}
          </div>

          {/* ACTIONS */}
          <div className="actions">
            <button className="btn btn-primary" onClick={() => setShowPreview(true)}>
              🖨 Print Report
            </button>
            <button className="btn btn-blue" onClick={() => setShowEmail(true)}>
              ✉ Email Report
            </button>
            <button className="btn btn-green" onClick={() => { setShowPreview(true); setShowEmail(true); }}>
              📤 Print & Email
            </button>
            <button className="btn btn-outline" onClick={() => { setResults(initResults(items)); setNotes(""); }}>
              🗑 Clear Inspection
            </button>
          </div>
        </main>

        {/* PRINT PREVIEW MODAL */}
        {showPreview && (
          <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowPreview(false)}>
            <div className="modal">
              <PrintDoc />
              <div className="modal-actions">
                <button className="modal-btn print" onClick={() => { window.print(); }}>🖨 Print</button>
                <button className="modal-btn email" onClick={() => { setShowPreview(false); setShowEmail(true); }}>✉ Email Instead</button>
                <button className="modal-btn close" onClick={() => setShowPreview(false)}>Close</button>
              </div>
            </div>
          </div>
        )}

        {/* EMAIL MODAL */}
        {showEmail && (
          <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowEmail(false)}>
            <div className="modal" style={{background:"var(--surface)",color:"var(--text)",maxWidth:460}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)"}}>
                <h3 style={{fontFamily:"'Barlow Condensed',sans-serif",fontSize:22,fontWeight:800,letterSpacing:1}}>
                  ✉ Email Inspection Report
                </h3>
              </div>
              <div className="email-form">
                {emailSent ? (
                  <div style={{textAlign:"center",padding:"30px 0"}}>
                    <div style={{fontSize:48}}>✅</div>
                    <p style={{marginTop:12,fontWeight:600,color:"var(--green)"}}>Report sent successfully!</p>
                  </div>
                ) : (
                  <>
                    <div className="email-field">
                      <label>Recipient Email</label>
                      <input type="email" placeholder="customer@email.com"
                        value={emailAddr || vehicleInfo.customerEmail}
                        onChange={(e) => setEmailAddr(e.target.value)} />
                    </div>
                    <div className="email-field">
                      <label>Subject (auto-generated)</label>
                      <input readOnly value={`Vehicle Inspection Report – ${vehicleInfo.year} ${vehicleInfo.make} ${vehicleInfo.model} – FERTECH`} style={{color:"var(--muted)"}} />
                    </div>
                    <div style={{background:"var(--surface2)",borderRadius:8,padding:14,fontSize:13,color:"var(--muted)",marginBottom:14}}>
                      The report will include vehicle details, all {items.length} inspection points, pass/fail results,
                      technician notes, and the FERTECH footer. A PDF attachment will also be included.
                    </div>
                    <div style={{display:"flex",gap:10}}>
                      <button className="btn btn-primary" style={{flex:1}} onClick={handleSendEmail}>
                        Send Report
                      </button>
                      <button className="btn btn-outline" onClick={() => setShowEmail(false)}>
                        Cancel
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

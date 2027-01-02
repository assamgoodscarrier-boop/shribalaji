"use client";

import Code128Barcode from "./LrPrintBarcode";
import LrUpiQr from "./LrUpiQr";

const LR_COPIES = [
  { type: "CONSIGNEE", color: "#DC2626", label: "CONSIGNEE COPY" },
  { type: "CONSIGNOR", color: "#0B1F3A", label: "CONSIGNOR COPY" },
  { type: "DRIVER", color: "#0B1F3A", label: "DRIVER COPY" },
  { type: "ACCOUNTS", color: "#DC2626", label: "ACCOUNTS COPY" },
];

const money = (value) => `₹${Number(value || 0).toFixed(2)}`;

const BELOW_TWENTY = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
  "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen",
];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function wordsUnderThousand(num) {
  const n = Number(num) || 0;
  if (n < 20) return BELOW_TWENTY[n];
  if (n < 100) {
    const ten = Math.floor(n / 10);
    const rest = n % 10;
    return rest ? `${TENS[ten]} ${BELOW_TWENTY[rest]}` : TENS[ten];
  }
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  return rest ? `${BELOW_TWENTY[hundred]} Hundred ${wordsUnderThousand(rest)}` : `${BELOW_TWENTY[hundred]} Hundred`;
}

function integerToWords(num) {
  const n = Math.floor(Number(num) || 0);
  if (n === 0) return "Zero";
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (crore) parts.push(`${wordsUnderThousand(crore)} Crore`);
  if (lakh) parts.push(`${wordsUnderThousand(lakh)} Lakh`);
  if (thousand) parts.push(`${wordsUnderThousand(thousand)} Thousand`);
  if (rest) parts.push(wordsUnderThousand(rest));
  return parts.join(" ");
}

function numberToWords(amount) {
  const value = Math.round((Number(amount) || 0) * 100) / 100;
  const rupees = Math.floor(value);
  const paise = Math.round((value - rupees) * 100);
  const rupeeWords = integerToWords(rupees);
  const paiseWords = paise ? integerToWords(paise) : "Zero";
  return `Rupees ${rupeeWords} and ${paiseWords} Paise Only`;
}

function amt(value) {
  return Number(value || 0).toFixed(2);
}

function getBuiltyType(paymentType) {
  const value = String(paymentType || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (value === "paid") return "PAID BUILTY";
  if (["cod", "self", "cod_delivery"].includes(value)) return "SELF BUILTY";
  return "TO PAY BUILTY";
}

const LR_TERMS_ITEMS = [
  "Goods carried at owner's risk. Carrier not responsible for leakage, breakage, or damage in transit.",
  "Subject to Panchkula (Haryana) jurisdiction only.",
  "Freight calculations are based on the chargeable weight shown on this LR.",
  "No claim will be entertained unless made in writing within 15 days from the date of booking.",
  "Booking is subject to the terms printed on this Lorry Receipt. Delivery will be given only against original LR.",
  "Consignee must verify contents and condition of goods at the time of delivery. No claim after delivery.",
];

function LRCopy({
  copy,
  lrNumber,
  form,
  paymentLabel,
  hideFreightOnPrint = false,
  deliveryTypeLabel = "DOOR DELIVERY",
  handlingTypeLabel = "FM PICKUP",
  actualWeight,
  chargedWeight,
  builtyCharge,
  toPayBuiltyCharge,
  codHandlingFee,
  grandTotal,
  compute,
  printText,
  codAmount,
}) {
  const charges = {
    freight: compute("freight"),
    hamali: compute("hamali"),
    doorDelivery: compute("doorDelivery"),
    localCartageCharges: compute("localCartageCharges"),
    localCartage: compute("localCartageCharges"),
    builtyCharge,
    toPayBuiltyCharge: Number(toPayBuiltyCharge) || 0,
    otherCharges: compute("otherCharges"),
    fmChargeAmount: Number(compute("fmChargeAmount")) || 0,
  };
  const builtyType = getBuiltyType(form?.paymentType || paymentLabel);
  const builtyTypeClass = builtyType === "PAID BUILTY"
    ? "lr-builty-type--paid"
    : builtyType === "SELF BUILTY"
      ? "lr-builty-type--self"
      : "lr-builty-type--to-pay";

  const fareLineSubtotal = (
    Number(charges.freight)
    + Number(charges.fmChargeAmount)
    + Number(charges.hamali)
    + Number(charges.doorDelivery)
    + Number(charges.localCartageCharges || charges.localCartage)
    + Number(charges.builtyCharge)
    + Number(charges.toPayBuiltyCharge)
    + Number(charges.otherCharges)
  );

  const storedGrandTotal = Number(grandTotal) || 0;
  const grandTotalNum = storedGrandTotal > 0 ? storedGrandTotal : fareLineSubtotal;
  const subtotal = fareLineSubtotal;
  const fareAmount = (value) => hideFreightOnPrint ? "PAID" : amt(value);
  const fareAmountCellClass = hideFreightOnPrint
    ? "col-amt whitespace-nowrap text-center"
    : "col-amt";

  return (
    <article className="lr-copy">
      {Number(form.codAmount) > 0 && (
        <div className="lr-watermark" aria-hidden="true">SELF</div>
      )}
      <div className="lr-copy-fit">
      <div className="lr-copy-inner">
      <header className="lr-h-company">
        <div className="lr-h-logo">
          <img src="/brand/sbt-logo.png" alt="" className="lr-logo-img" />
        </div>
        <div className="lr-h-brand-text">
          <strong className="lr-company-name">
            <span className="lr-company-name-shri">SHRI</span>
            <span className="lr-company-name-main">BALAJI</span>
          </strong>
          <span className="lr-company-transport">
            <span className="lr-company-transport-rule" aria-hidden="true" />
            TRANSPORT
            <span className="lr-company-transport-rule" aria-hidden="true" />
          </span>
          <span className="lr-tagline">A UNIT OF SB ENTERPRISES</span>
        </div>
        <div className="lr-h-details">
          <p>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>
              <b>Head Office:</b> PLOT NO. 89/90, PHASE 1 INDUSTRIAL AREA
              <br />PANCHKULA, HARYANA 134113
            </span>
          </p>
          <p>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.1 10.4a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 2.2 2.5Z" />
            </svg>
            <span><b>Ph.:</b> 9056762686</span>
          </p>
          <p>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M7 10h4M7 14h10M15 10h2" />
            </svg>
            <span><b>Transporter ID :</b> 06UDEPA4946P1Z0</span>
          </p>
        </div>
      </header>

      <div className="lr-booking-point">
        <div className="lr-booking-point-title">BOOKING POINT</div>
        <div className="lr-booking-point-cities" aria-label="Booking points">
          <span>Chandigarh</span><span className="lr-booking-point-separator">♦</span>
          <span>Panchkula</span><span className="lr-booking-point-separator">♦</span>
          <span>Baddi</span><span className="lr-booking-point-separator">♦</span>
          <span>Kala Amb</span><span className="lr-booking-point-separator">♦</span>
          <span>Paonta Sahib</span><span className="lr-booking-point-separator">♦</span>
          <span>Solan</span><span className="lr-booking-point-separator">♦</span>
          <span>Barwala</span><span className="lr-booking-point-separator">♦</span>
          <span>Derabassi</span><span className="lr-booking-point-separator">♦</span>
          <span>Manimajra</span><span className="lr-booking-point-separator">♦</span>
          <span>Mohali</span>
        </div>
      </div>

      <div className="lr-h-title">
        <div className="lr-h-title-left">
          <span className="lr-copy-badge" style={{ backgroundColor: copy.color }}>{copy.label}</span>
          <h1>LORRY RECEIPT / BILTY</h1>
          <div className="lr-title-pills">
            {!hideFreightOnPrint && <span className="lr-payment-pill">{paymentLabel}</span>}
            <span className={`lr-delivery-pill ${deliveryTypeLabel.includes("GODOWN") ? "lr-delivery-pill-godown" : "lr-delivery-pill-door"}`}>
              {deliveryTypeLabel}
            </span>
            <span className={`lr-handling-pill ${handlingTypeLabel.includes("SELF") ? "lr-handling-pill-selfdrop" : "lr-handling-pill-fm"}`}>
              {handlingTypeLabel}
            </span>
          </div>
        </div>
        <div className="lr-h-title-datetime">
          <div className="lr-datetime-block">
            <span><b>Date</b>{printText(form.bookingDate)}</span>
            <span><b>Time</b>{printText(form.bookingTime)}</span>
          </div>
        </div>
        <div className="lr-h-title-lr">
          <div className="lr-lr-block">
            <span className="lr-label">LR NO.</span>
            <strong>{lrNumber}</strong>
            <Code128Barcode value={lrNumber} />
          </div>
        </div>
        <LrUpiQr
          lrNumber={lrNumber}
          amount={grandTotalNum}
          size={120}
          compact
          hideAmount={hideFreightOnPrint}
        />
      </div>

      <div className={`lr-route-row${form.deliveryType === "godown" ? " lr-route-row-godown" : ""}`}>
        <span><b>Booking Branch</b>{printText(form.bookingBranch)}</span>
        <span><b>Delivery Branch</b>{printText(form.deliveryBranch)}</span>
        <span><b>Delivery At</b>{printText(form.deliveryAt)}</span>
        <div className="lr-tracking-prompt" aria-label="Shipment tracking instructions">
          <p>
            Track your shipment online at{" "}
            <strong className="lr-tracking-url">www.shribalajitransport.in</strong>
            {" "}using LR No. <strong className="lr-tracking-number">{lrNumber}</strong>
          </p>
          <p lang="hi">
            अपने LR नंबर से{" "}
            <strong className="lr-tracking-url">www.shribalajitransport.in</strong>
            {" "}पर शिपमेंट ट्रैक करें
          </p>
        </div>
      </div>
      {form.deliveryType === "godown" && (
        <div className="lr-godown-block-top">
          <div className="lr-godown-block-top-title">GODOWN DELIVERY DETAILS</div>
          <div className="lr-godown-block-top-body">
            <div className="lr-godown-block-top-row">
              <span className="lr-godown-block-top-key">Address:</span>
              <span className="lr-godown-block-top-val">{form.godownAddress || form.deliveryAt || "—"}</span>
            </div>
            <div className="lr-godown-block-top-row">
              <span className="lr-godown-block-top-key">Mobile:</span>
              <span className="lr-godown-block-top-val">{form.godownMobile || "—"}</span>
            </div>
          </div>
        </div>
      )}

      <div className="lr-parties">
        <div className="lr-party">
          <h2>Consignor</h2>
          <p><b>Name</b><span>{printText(form.consignorName)}</span></p>
          <p><b>Mobile</b><span>{printText(form.consignorMobile)}</span></p>
          <p><b>GST</b><span>{printText(form.consignorGst)}</span></p>
          <p className="lr-party-address"><b>Address</b><span>{printText(form.consignorAddress)}</span></p>
        </div>
        <div className="lr-party">
          <h2>Consignee</h2>
          <p><b>Name</b><span>{printText(form.consigneeName)}</span></p>
          <p><b>Mobile</b><span>{printText(form.consigneeMobile)}</span></p>
          <p><b>{form.consigneeIdType === "PAN" ? "PAN" : form.consigneeIdType === "Aadhaar" ? "Aadhaar" : "GST"}</b><span>{printText(form.consigneeIdNumber || form.consigneeGst)}</span></p>
          <p className="lr-party-address"><b>Address</b><span>{printText(form.consigneeAddress)}</span></p>
        </div>
      </div>

      <div className="lr-main-duo">
        <div className="lr-main-left">
          <table className="lr-table lr-goods-table">
            <thead>
              <tr>
                <th>Articles</th>
                <th>Pkg Type</th>
                <th>Pkgs</th>
                <th>Invoice</th>
                <th>E-Way</th>
                <th>Risk</th>
                <th>Decl. Value</th>
                <th>COD</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{printText(form.articles)}</td>
                <td>{printText(form.packageType)}</td>
                <td>{printText(form.noOfPackages)}</td>
                <td>{printText(form.invoiceNumber)}</td>
                <td>{printText(form.ewayBillNumber)}</td>
                <td>{printText(form.riskType).replace("_risk", "")}</td>
                <td>{money(form.declaredValue)}</td>
                <td>{codAmount > 0 ? money(codAmount) : "Prepaid"}</td>
              </tr>
            </tbody>
          </table>

          <table className="lr-table lr-weight-table">
            <thead>
              <tr>
                <th>Actual Wt (KG)</th>
                <th>Charged Wt (KG)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{actualWeight.toFixed(2)}</td>
                <td>{chargedWeight.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
          <div className="lr-tc-fill">
            <div className="lr-tc-title">TERMS & CONDITIONS</div>
            <ol className="lr-tc-list">
              {LR_TERMS_ITEMS.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <div className={`lr-builty-type ${builtyTypeClass}`}>
              {builtyType}
            </div>
          </div>
        </div>

        <div className="lr-main-right">
          <section className="lr-section lr-fare-section">
            <div className="lr-section-title">5. FARE / CHARGES BREAKUP</div>
            <table className="lr-fare-tbl">
              <thead>
                <tr>
                  <th className="col-sn">SN</th>
                  <th className="col-part">PARTICULARS</th>
                  <th className="col-amt">AMOUNT (₹)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="col-sn">1</td>
                  <td>Freight</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.freight)}</td>
                </tr>
                <tr>
                  <td className="col-sn">2</td>
                  <td>FM Charges</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.fmChargeAmount)}</td>
                </tr>
                <tr>
                  <td className="col-sn">3</td>
                  <td>Hamali</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.hamali)}</td>
                </tr>
                <tr>
                  <td className="col-sn">4</td>
                  <td>Door Delivery</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.doorDelivery)}</td>
                </tr>
                <tr>
                  <td className="col-sn">5</td>
                  <td>Local Cartage Charges</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.localCartageCharges || charges.localCartage)}</td>
                </tr>
                <tr>
                  <td className="col-sn">6</td>
                  <td>Builty Charge</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.builtyCharge)}</td>
                </tr>
                <tr>
                  <td className="col-sn">7</td>
                  <td>To Pay Builty Charge</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.toPayBuiltyCharge)}</td>
                </tr>
                <tr>
                  <td className="col-sn">8</td>
                  <td>Other Charges</td>
                  <td className={fareAmountCellClass}>{fareAmount(charges.otherCharges)}</td>
                </tr>
                <tr className="row-subtotal">
                  <td colSpan={2}>SUB TOTAL</td>
                  <td className={fareAmountCellClass}>{fareAmount(subtotal)}</td>
                </tr>
                <tr className="row-grand">
                  <td colSpan={2}>GRAND TOTAL</td>
                  <td className={fareAmountCellClass}>
                    {hideFreightOnPrint ? "PAID" : `₹ ${amt(grandTotalNum)}`}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="lr-grand-banner" aria-label="Grand total">
              <div className="lr-grand-banner-head">
                <span className="lr-grand-banner-label">TOTAL AMOUNT</span>
                <span className="lr-grand-banner-amount">
                  {hideFreightOnPrint ? "₹ PAID" : `₹ ${amt(grandTotalNum)}`}
                </span>
              </div>
              {!hideFreightOnPrint && (
                <div className="lr-grand-banner-words">{numberToWords(grandTotalNum)}</div>
              )}
            </div>

            <div className="lr-pay-stamp-row lr-pay-stamp-row--solo">
              <div className="lr-stamp-box">
                <div className="lr-stamp-label">RECEIVER&apos;S STAMP &amp; SIGNATURE</div>
                <div className="lr-stamp-space" />
              </div>
            </div>
          </section>
        </div>

      <section className="lr-liability-notice" aria-label="Liability notice">
        <h2 className="lr-liability-notice-title">NOTICE / नोटिस</h2>
        <p className="lr-liability-notice-text">
          नोटिस: माल की जिम्मेदारी 5 से 10 दिन तक ही कंपनी की होगी। इस अवधि के बाद कंपनी किसी भी प्रकार की हानि, शिकायत या दावे के लिए जिम्मेदार नहीं होगी।
        </p>
      </section>
      </div>
      </div>

      <footer className="lr-copy-footer">
        <div className="lr-signatures">
          <div className="lr-signature-slot">
            <div className="lr-signature-pad" />
            <span className="lr-signature-label">Booking Clerk Signature</span>
          </div>
          <div className="lr-signature-slot">
            <div className="lr-signature-pad" />
            <span className="lr-signature-label">Receiver Signature</span>
          </div>
          <div className="lr-signature-slot">
            <div className="lr-signature-pad" />
            <span className="lr-signature-label">Customer Signature</span>
          </div>
        </div>
      </footer>
      </div>
    </article>
  );
}

export default function LrPrintLayout(props) {
  const { lrNumber, form, goods } = props;
  const codAmount = Number(props.form.codAmount) || 0;
  const copyProps = { ...props, codAmount };
  const packageCount = Math.max(0, Math.floor(Number(goods?.packages || form?.noOfPackages || 1)));

  return (
    <section className="lr-print-sheet" aria-label="Shri Balaji Transport LR print view">
      <div className="lr-print-container lr-print-container--portrait-dual">
        {[LR_COPIES.slice(0, 2), LR_COPIES.slice(2)].map((copies, pageIndex) => (
          <div
            key={`lr-copy-page-${pageIndex + 1}`}
            className="lr-print-page"
            aria-label={`LR copies page ${pageIndex + 1}`}
          >
            {copies.map((copy) => (
              <LRCopy key={copy.type} copy={copy} {...copyProps} />
            ))}
          </div>
        ))}
      </div>

      {packageCount > 0 && (
        <section className="lr-sticker-sheet" aria-label="Package stickers">
          {Array.from({ length: packageCount }).map((_, i) => (
            <div key={`sticker-${i}`} className="lr-sticker">
              <div className="lr-sticker-header">
                <img
                  src="/brand/sbt-logo.png"
                  alt=""
                  className="lr-sticker-logo"
                />
                <span className="lr-sticker-brand">SHRI BALAJI TRANSPORT</span>
                <span className="lr-sticker-tag">A UNIT OF SD ENTERPRISES</span>
              </div>

              <div className="lr-sticker-lr">
                <span className="lr-sticker-lr-label">LR NO.</span>
                <span className="lr-sticker-lr-value">{lrNumber}</span>
              </div>

              <div className="lr-sticker-footer">
                <span>Ph: 9056762686</span>
                <span>Shri Balaji Transport</span>
                <span>GSTIN: 06HNAPM3923G1Z3</span>
              </div>
            </div>
          ))}
        </section>
      )}
    </section>
  );
}

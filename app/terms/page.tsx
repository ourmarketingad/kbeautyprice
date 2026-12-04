export const metadata = {
  title: "Terms",
  description: "Terms for using KBeautyPrice: what the published price ranges are, what they are not, and the rules for reporting prices and listing clinics.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <div className="narrow">
      <h1>Terms of use</h1>
      <h2>Reference information</h2>
      <p>Prices here are reference information from public sources. They are not a quote, an offer or medical advice, and a clinic may charge a different amount.</p>
      <h2>Not a clinic</h2>
      <p>KBeautyPrice is not a medical institution. It does not diagnose, recommend treatment or rank clinics.</p>
      <h2>Related service</h2>
      <p>The operator also runs COMEDI, a foreign patient coordination service. Clinics may pay COMEDI a referral fee, explained in writing before booking.</p>
      <h2>Clinic listings</h2>
      <p>Listed clinic pages and clinic-provided prices are advertising information from that clinic. They are separate from published price ranges, are not rankings and are not recommendations.</p>
      <h2>Your reports</h2>
      <p>Report only what you paid yourself. Do not include personal or health details, and do not post false information. We may decline or remove any report.</p>
    </div>
  );
}

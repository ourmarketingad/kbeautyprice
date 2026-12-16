export const metadata = {
  title: "Privacy",
  description: "What KBeautyPrice collects when you browse, report a price or list a clinic, how it is used, and how to ask for it to be removed.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="narrow">
      <h1>Privacy notice</h1>
      <p>Operator: OUR Marketing (아워마케팅). Contact: ourmarketingad@gmail.com.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Price reports: treatment, amount, price, year and any notes you write.</li>
        <li>If you create an account: your email address and the reports linked to it.</li>
        <li>Clinic applications: clinic name, contact name, work email, phone and your message.</li>
      </ul>
      <p>You do not need an account to report a price. Please do not write names, phone numbers or health details in notes.</p>
      <h2>Why</h2>
      <p>To check reports and publish anonymous price ranges, and to let you see your own reports.</p>
      <h2>Keeping and deleting</h2>
      <p>We keep account data until you ask us to delete it. To delete your account or reports, or to ask what we hold, write to the address above.</p>
      <h2>Service providers</h2>
      <p>Hosting by Vercel and database and sign-in by Supabase, which may process data outside Korea.</p>
      <ul>
        <li>
          Google Analytics 4 (Google LLC). Purpose: counting visits and improving the site. Data: pages visited, device and browser, approximate
          region, and where you came from. When you tap a contact link (WhatsApp, LINE, phone), our server also sends Google Analytics the link
          type and the page, without your name or contact details. Processed outside Korea, including the United States.
        </li>
        <li>
          Microsoft Clarity (Microsoft Corporation). Purpose: seeing how pages are used so we can fix pages that are hard to use. Data: pages
          visited, device, approximate region, clicks and scrolling. By default Clarity masks text typed into forms. Not loaded on sign-in, account and admin
          pages. Processed outside Korea, including the United States.
        </li>
        <li>
          Meta Pixel (Meta Platforms, Inc., United States). Purpose: measuring our ads on Facebook and Instagram. Data: pages visited and taps on
          contact links (WhatsApp, LINE, phone), with browser, device and ad information. Your name, phone number and anything you type into forms
          are not sent. Not loaded on sign-in, account and admin pages. Processed outside Korea, including the United States.
        </li>
      </ul>
      <h2>Cookies</h2>
      <p>
        Google Analytics sets the cookies _ga and _ga_* to tell visits apart. Microsoft Clarity sets _clck and _clsk to group page views into a
        visit. Meta Pixel sets _fbp to recognise the same browser across visits. Sign-in uses its own cookies only when you log in.
      </p>
      <p>
        To refuse them, block or delete cookies in your browser settings; prices and reports still work without them. Google also offers a
        browser add-on that turns off Google Analytics (tools.google.com/dlpage/gaoptout). To limit ads based on this
        data, use facebook.com/adpreferences.
      </p>
    </div>
  );
}

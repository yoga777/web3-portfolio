import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — YogaLab",
  description:
    "Privacy policy for YogaLab and the Youtube-Automation application.",
};

export default function PrivacyPage() {
  return (
    <main
      style={{
        maxWidth: 760,
        margin: "0 auto",
        padding: "64px 24px 96px",
        lineHeight: 1.7,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <h1>Privacy Policy</h1>
      <p>Last updated: December 14, 2026</p>

      <h2>Overview</h2>
      <p>
        This website (yogalab.my.id) is the personal portfolio of Yuga Adi
        Kusuma. This policy also covers the <strong>Youtube-Automation</strong>{" "}
        application, a personal tool used by its owner to publish videos to
        the owner&apos;s own YouTube channel.
      </p>

      <h2>Data accessed through Google / YouTube</h2>
      <p>
        Youtube-Automation uses the YouTube Data API v3 with the channel
        owner&apos;s explicit authorization (OAuth) solely to upload videos
        to, and read basic channel information from, the owner&apos;s own
        YouTube channel. The application does not access data belonging to
        any other user.
      </p>

      <h2>How data is stored and shared</h2>
      <p>
        OAuth tokens are stored locally on the owner&apos;s own computer and
        are never sold, shared with third parties, or used for advertising.
        No personal data of website visitors is collected beyond standard,
        anonymous server logs provided by the hosting platform.
      </p>

      <h2>Revoking access</h2>
      <p>
        Access can be revoked at any time from the Google Account security
        settings page (Third-party access), which immediately invalidates
        the application&apos;s tokens.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent to the site owner through{" "}
        <a href="https://www.yogalab.my.id">www.yogalab.my.id</a>.
      </p>
    </main>
  );
}

import type { Metadata } from 'next';

import { pageMeta } from '@/lib/seo';
import LegalDocument from '@/components/LegalDocument';

export const metadata: Metadata = pageMeta({
  title: 'Delete Your ChoreMaxx Account',
  description: 'How to delete your ChoreMaxx account and data in the app or by email, what is deleted, and what is kept.',
  path: '/delete-account',
});

export default function DeleteAccountPage() {
  return (
    <LegalDocument title="Delete your ChoreMaxx account" lastUpdated="2026-12-04">
      <p>
        This page explains how to delete your account in the <strong>ChoreMaxx</strong> app (Choremaxx, by Mytikas 73
        Inc.) and what happens to your data.
      </p>

      <h2>Delete it in the app (fastest)</h2>
      <ol>
        <li>Open ChoreMaxx and sign in.</li>
        <li>Go to <strong>Settings</strong>.</li>
        <li>Tap <strong>Delete account</strong>.</li>
        <li>Confirm. Your account is deleted right away and you are signed out.</li>
      </ol>

      <h2>Can’t open the app?</h2>
      <p>
        Email <a href="mailto:privacy@choremaxx.app">privacy@choremaxx.app</a> from the address on your account with
        the subject “Delete my account”. We verify the request and delete the account within 30 days.
      </p>

      <h2>What is deleted</h2>
      <ul>
        <li>Your profile: email, display name and avatar.</li>
        <li>Your sign-in and your link to the household.</li>
        <li>Your push notification tokens and your personal settings.</li>
      </ul>

      <h2>What is kept</h2>
      <ul>
        <li>
          Shared household content, such as tasks, groceries and rewards, may remain for the other members until the
          household itself is deleted by its owner.
        </li>
        <li>
          Purchase records held by Apple or Google, and records we must keep for tax or legal reasons, are kept for
          the period the law requires.
        </li>
        <li>Backups are overwritten within 30 days.</li>
      </ul>

      <h2>Delete some data without deleting your account</h2>
      <p>
        Parents and admins can remove a child’s profile, tasks and proof photos from within the app. To ask for other
        data to be removed, email <a href="mailto:privacy@choremaxx.app">privacy@choremaxx.app</a>.
      </p>
    </LegalDocument>
  );
}

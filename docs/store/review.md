# App review: sign-in, notes and test steps

Reviewers tap **Try the demo library** on the sign-in screen (since build 6; before it, the demo key `dmmdemo`
typed as the API key of any provider, which still works).
It opens a sample library of Blender Foundation open movies (Creative Commons
Attribution 3.0) whose files really play, streamed from the Internet Archive. No
debrid account is needed. Adds and deletes for the demo provider change only
the sample library on that device until the app is closed. The demo key never reaches DMM's sync or the
browser handoff (`src/demo.ts`, tested in `src/demo.test.ts`).

| Demo item | State | What it shows |
|---|---|---|
| Tears of Steel (2012) 1080p | Ready | A video and three subtitle files (en, de, es) |
| Sintel (2010) 2K | Ready | One video |
| Big Buck Bunny (2008) 720p | Ready | One video |
| Cosmos Laundromat (2015) | Downloading, 62 % | Progress, speed and seeders; its file does not open yet |

## App Store Connect: App Review Information

Build 6 used the visible demo button and no required username or password.
On December 12 we asked App Review on each platform whether they need a
dedicated live account or will approve demo mode under
[Guideline 2.1(a)](https://developer.apple.com/app-store/review/guidelines/#app-completeness).
Check the reply before resubmitting. Never paste production credentials into review notes.

### Draft notes for the next Apple submission

Confirm the build number, access method and device results before sending.

```text
DMM Mobile manages files in existing cloud accounts. It supports Real-Debrid, AllDebrid, TorBox, Premiumize, Offcloud and Debrid-Link. It sells no accounts or content. When you add a magnet, your provider performs the transfer. The app does not run a peer-to-peer client.

We corrected the store descriptions and removed older screenshots and an iPhone preview that showed previous navigation or sign-in screens. The search field in Library filters your files. On iPhone, iPad and Apple TV there is no separate title Search tab, Movies or Shows catalogue, or signed-in handoff to DMM title pages. These rules apply to every account.

Anyone can choose “Try the demo library” on the sign-in screen. It shows four Blender Foundation films. Three stream from the Internet Archive. Cosmos Laundromat shows simulated download progress at 62%. The demo simulates transfers and deletions locally until you close the app. It has no shows, so its Calendar starts empty. It does not sign in to a provider or sync demo credentials.

1. Choose “Try the demo library”. On Home, open Tears of Steel and select Open. Choose a subtitle in the player. After 30 seconds, go back to Home to see Continue Watching.
2. Open Library. Search for Sintel, then clear the filter. Select Torrents to see individual transfers and their actions.
3. In Library, choose + and enter this example magnet. The demo shows the item as queued and does not send it to a provider.
magnet:?xt=urn:btih:dd8255ecdc7ca55fb0bbf81323d87062db1f6d1c&dn=Big+Buck+Bunny
4. On Apple TV use the remote to browse, select an item and play it. The sign-in QR code pairs with a phone signed in to DMM. You can also enter a provider key on the TV.
5. On iPhone and iPad you can also open a magnet or torrent file from another app, share a link, back up or restore a library and enable episode notifications.

A connected account loads the provider’s files and supports live transfers, deletion and provider-specific actions such as reinsertion. Logins and settings sync through the DMM server shown in Accounts. You can change that server. Optional Trakt and Simkl connections in Settings provide lists and watch history. Calendar lists episodes from your shows. Selecting an episode outside your library opens its show details inside the app.

Contact support@debridmediamanager.com
```

## Google Play Console: App access

- **All or some functionality is restricted:** Yes
- **Instruction name:** Demo library
- **User name:** `demo`
- **Password:** `dmmdemo`
- **Any other information** (under 500 characters):

```text
No account needed: on Sign in, type dmmdemo as the TorBox API token and tap Save key.
It opens a sample library of open movies (CC BY) that really play. On Android TV,
choose "Enter an API key instead" first. The app manages the user's own debrid
cloud storage; it hosts no content and downloads nothing over peer-to-peer itself.
```

## Test steps per platform

Run these on the release build before each submission, signed in with `dmmdemo`
only (never a real account on a store build under test).

| # | Step | Expected | iPhone | iPad | Apple TV | Android phone | Android tablet | Android TV |
|---|---|---|---|---|---|---|---|---|
| 1 | Fresh install, open | Sign-in screen (TV: QR code and "Enter an API key instead") | | | | | | |
| 2 | Try the demo library (Android: or TorBox API token `dmmdemo`, Save key) | Home with 4 film posters under Recently Added; Library the same 4, Torrents 4 items, Cosmos Laundromat at 62 % | | | | | | |
| 3 | Open Tears of Steel, then its release | Title page with backdrop, plot and one copy; the release has 1 video and 3 subtitle files | | | | | | |
| 4 | Open (title page) | Plays in the built-in player; Subtitles lists the 3 .srt files and shows one when picked; leaving after 30 s and opening again offers Resume; Home lists it under Continue Watching | | | | | | |
| 5 | Open Cosmos Laundromat | "This demo file is still downloading." | | | | | | |
| 6 | Torrents, row menu, Delete Sintel | Sintel gone until the app is closed | | | | | | |
| 7 | Add the magnet from the notes | Big Buck Bunny shows 2 copies; under Torrents a "Big Buck Bunny" row, queued (demo) | | | | | | |
| 8 | Search "sintel", tap a result | DMM page opens in the browser, signed out; iPhone and iPad have no Search tab (build 6) | n/a | n/a | n/a | | | n/a |
| 9 | Settings, Privacy policy | debridmediamanager.com/privacy opens (TV: address shown) | | | | | | |
| 9a | Home, calendar button | Calendar opens, empty (the demo films are no shows); Settings → New-episode alerts on asks to allow notifications (not on TVs, which have no such setting) | | | n/a | | | n/a |
| 10 | Accounts, Disconnect TorBox | Back to sign-in, library empty | | | | | | |
| 11 | Close and reopen after step 2 | Still signed in, demo library reset to 4 items | | | | | | |

Step 8 opens signed out on purpose: the demo key is not handed to the browser.

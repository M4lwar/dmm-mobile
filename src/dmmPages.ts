import { Platform } from 'react-native';

/**
 * How the app sends a title it does not hold to its DMM page, where releases are found and added to the library:
 * the browser, signed in as the app (Search's handoff), a QR code of the plain page on a TV, or not at all.
 *
 * iPhone, iPad and Apple TV never link there. App Review rejected 1.3.0 build 5 twice under guideline 5.6
 * (2026-11-16, 2026-12-07) for features "intentionally hidden during the review process": the review's demo key never
 * reaches the handoff, so reviewers only ever saw a signed-out page, while a real account opened DMM's releases with
 * one tap. On Apple's platforms the app is only the user's own library: Search, "Open on DMM" and the Calendar's
 * links to DMM are gone there, for every account alike.
 */
export type DmmPageLink = 'browser' | 'qr' | 'none';

export function dmmPageLink(os: string, tv: boolean): DmmPageLink {
	if (os === 'ios') return 'none';
	return tv ? 'qr' : 'browser';
}

/** This device's way to DMM's title pages. */
export const DMM_PAGE_LINK: DmmPageLink = dmmPageLink(Platform.OS, Boolean(Platform.isTV));

/**
 * Home's Movies and Shows pages (DMM web's Trakt browse grids): the films and shows out now, most of which the library
 * lacks, so each leads on to DMM. Where nothing links there they are only a catalogue of new releases with no way to
 * use it, which App Review would rightly take for one: not on Apple's platforms.
 */
export const showsBrowse = (link: DmmPageLink): boolean => link !== 'none';

/** The Search tab: its rows open DMM pages in the browser, so only where the browser link is. */
export const showsSearchTab = (link: DmmPageLink): boolean => link === 'browser';

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.dn-9i1bpi {
  cx: 22.1px;
  cy: 18px;
  r: 2.08px;
}

.foahgcc2k {
  cx: 11.17px;
  cy: 19.78px;
  r: 2.08px;
}

.ik6e8m2zj {
  d: path("M20.5 5.5a2.2 2.2 0 0 0-1.7-.6c-1.14.2-1.53 1.44-1.9 2.64c-.5 1.6-.9 2.6-2 2.75c-1.62.23-2.82-.74-4.01-1.69S8.77 6.84 7.56 7.39q-1.3.61-1 4.33a40 40 0 0 1 .08 6.37a23 23 0 0 1-1.46 7.67l-.05.2v.2l.1.2l.2.1a.6.6 0 0 0 .5 0l.17-.22a24 24 0 0 0 1.6-8.11a40 40 0 0 0-.09-6.51c-.18-2.17.14-3.16.4-3.28c.56-.27 1.2.23 2.23 1.06c1.22 1 2.73 2.24 4.8 1.93c1.83-.28 2.39-2.05 2.84-3.47c.3-.94.6-1.86 1.1-1.86a1.3 1.3 0 0 1 .87.37c2.66 2.08 6.68 10.94 7.31 17.52a.5.5 0 0 0 .2.35a.6.6 0 0 0 .4.1l.17-.04l.16-.13a.4.4 0 0 0 .1-.2v-.18c-.69-7.04-4.88-16.08-7.72-18.29m-1.94 12.27a.4.4 0 0 0-.25.1a.4.4 0 0 0-.1.25a1.35 1.35 0 0 1-1.25 1.4a1.3 1.3 0 0 1-1.66-.86l-.1-.1l-.1-.1h-.1a.4.4 0 0 0-.3.1l-.05.1v.1a.3.3 0 0 0 0 .16a2 2 0 0 0 .74 1a2 2 0 0 0 1.2.35a3 3 0 0 0 .5 0a2.06 2.06 0 0 0 1.84-2.11a.4.4 0 0 0-.1-.24a.4.4 0 0 0-.27-.15");
}

.kdzxs4b0g {
  fill: var(--svg-color--ef4357, #ef4357);
}

.kf3gqu6hp {
  fill: var(--svg-color--7b87db, #7b87db);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.mukxo8vuo {
  fill: var(--svg-color--7b87db, #7b87db);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q21f4z-ik {
  fill: var(--svg-color--fff, #fff);
  d: path("M12.71 26.93a15 15 0 0 0 1.08-5.43a29 29 0 0 0-.08-4.57c-.14-1-.14-2.5.43-2.72c1.43-.64 2.72 2.43 5.15 2.08c2-.29 1.42-3.65 2.85-3.86c1.82-.27 5.67 7.61 6.16 13.14a10 10 0 0 1-7.04 4.34a10 10 0 0 1-8.54-3.01");
}

.stwv7ibqj {
  d: path("m24.8 17.93l-2.26-.12l1.89-1.17a.2.2 0 0 0 .1-.2a.2.2 0 0 0 0-.2l-.06-.03l-.1-.05h-.2l-2.59 1.6a.3.3 0 0 0-.11.12a.3.3 0 0 0 0 .17a.2.2 0 0 0 .1.14l.14.06l3.1.16a.2.2 0 0 0 .17-.07l.02-.14a.3.3 0 0 0 0-.2a.3.3 0 0 0-.2-.07");
}

.tvaaqeynd {
  d: path("M21.66 15.4h.13l.1-.1l.1-.1v-.33a2.9 2.9 0 0 0-2.75-1.34a2.7 2.7 0 0 0-2 2v.1a.3.3 0 0 0 0 .2h.1a.2.2 0 0 0 .1.1h.1a.4.4 0 0 0 .2 0a.4.4 0 0 0 .13-.23a2 2 0 0 1 1.48-1.46a2.2 2.2 0 0 1 2 .94v.1a.4.4 0 0 0 .2 0l.1.1");
}

.v7rrjubji {
  fill: var(--svg-color--b4bcf6, #b4bcf6);
  d: path("M13.71 21.5a29 29 0 0 0 0-4.57c-.1-1-.1-2.48.47-2.74c1.4-.62 2.68 2.45 5.1 2.1c2-.29 1.43-3.65 2.86-3.86c1.86-.29 5.65 7.57 6.19 13.1A10 10 0 1 0 10 20a10 10 0 0 0 2.74 6.86a16 16 0 0 0 1-5.35");
}

.v8ntmwb_v {
  fill: var(--svg-color--b4bcf6, #b4bcf6);
  d: path("M24.86 17.86a.2.2 0 0 0-.07-.15l-.11-.05h-.14l-.45.08l-.22-.26a2 2 0 0 0-2.81 0a2 2 0 0 0-.48.78l-.33.01a2 2 0 0 0-1 .29l-.18-.22a2 2 0 0 0-1.43-.58a2 2 0 0 0-1.43.58a2 2 0 0 0-.5.95l-.57.1a.4.4 0 0 0-.18.14a.4.4 0 0 0-.07.21a.4.4 0 0 0 .14.2a.4.4 0 0 0 .18.07l.46-.07a2 2 0 0 0 .57 1.2a2 2 0 0 0 3.39-1.43a2 2 0 0 0-.12-.64a1.4 1.4 0 0 1 .72-.21l.21.05a2 2 0 0 0 .6 1.38a2 2 0 0 0 2.8 0a2 2 0 0 0 .58-1.43a2 2 0 0 0-.07-.57l.32-.05a.3.3 0 0 0 .22-.14a.4.4 0 0 0 0-.34Zm-8.56 1.88a1.35 1.35 0 1 1 2.7 0a1.36 1.36 0 1 1-2.71 0m4.78-.88a1.36 1.36 0 1 1 2.73 0a1.36 1.36 0 1 1-2.71 0");
}

.x7z170bca {
  fill: var(--svg-color--181818, #181818);
}
</style><path class="kf3gqu6hp"/><path class="mukxo8vuo"/><path class="v7rrjubji"/><path class="q21f4z-ik"/><g transform="translate(8.57 8.57)scale(.71429)" class="kdzxs4b0g"><circle class="foahgcc2k"/><circle class="dn-9i1bpi"/></g><g transform="translate(8.57 8.57)scale(.71429)" class="x7z170bca"><path class="ik6e8m2zj"/><path id="SVGQJTakcWT" class="stwv7ibqj"/><use href="#SVGQJTakcWT" transform="matrix(-.9806 -.1431 .1799 -1.0004 29.38 40.64)"/><path id="SVGzVSRiddK" class="tvaaqeynd"/><use href="#SVGzVSRiddK" transform="matrix(-.9999 .2981 .2219 .9642 28.97 -4.2)"/></g><path class="v8ntmwb_v"/>`,
		"fallback": "vscode-icons:folder-type-snaplet-opened",
	});
}

export default Component;

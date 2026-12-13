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
		"content": `<style>.d2tkq2bcb {
  cx: 14.65px;
  cy: 16.2px;
  fill: var(--svg-color--f1c27d, #f1c27d);
  rx: 10.44px;
  ry: 12.8px;
}

.nt4lk-bwv {
  fill: var(--svg-color--400000, #400000);
  d: path("M4.2 16.17a13 13 0 0 1-.45-1.87a5 5 0 0 1 .16-2.81c.3-.64.85-1.09 1.12-1.78c.58-1.48.38-3.21 1.34-4.54a6.3 6.3 0 0 1 5.27-2.94C15 2.45 19.05.6 21.66 4.67s2.42 3.1 3.27 6.05s.71 4.47.64 4.7a4 4 0 0 1-.48.75s-.75-2.43-4.45-2.65a8 8 0 0 1-2.79-.63c-1.27-.6-2.14-1.2-3.6-1q-1.49.18-2.96.41c-1.44.23-4.36.46-5.13 2c-.87 1.72-1.95 1.86-1.96 1.87");
}

.p64kkmb2f {
  fill: var(--svg-color--ededed, #ededed);
  d: path("M7.6 15.6a7 7 0 0 1 2.16.11a4 4 0 0 1 1.91 1.08a.04.04 0 0 1 0 .06l-.03.02a12 12 0 0 1-1.2 0a5 5 0 0 1-.93-.13a4 4 0 0 1-.9-.34a4 4 0 0 1-1-.7l-.06-.03a.04.04 0 0 1 0-.06z");
}

.qs0_5hx0a {
  fill: var(--svg-color--1e1e1e, #1e1e1e);
  d: path("M7.6 14a13 13 0 0 1 2.66.28a5 5 0 0 1 1.3.4a3 3 0 0 1 1.07.92l-.01.04h-.03l-2.44-.95a19 19 0 0 0-2.57-.65v-.05");
}

.t8grs0cpv {
  fill: var(--svg-color--ededed, #ededed);
  d: path("M21.26 15.7a4 4 0 0 1-1 .7a5 5 0 0 1-.9.34a5 5 0 0 1-.93.12a12 12 0 0 1-1.18 0h-.05a.04.04 0 0 1-.04-.05l.02-.02a4 4 0 0 1 1.91-1.08a7 7 0 0 1 2.19-.11a.04.04 0 0 1 .03.05Z");
}

.ths-2_3ge {
  fill: var(--svg-color--400000, #400000);
  d: path("M6.16 14.3a5.3 5.3 0 0 0 .29 4.02c1.01 2.5 7.24-.67 7.6-.67s1.38-.5 3.77.97s5.36-1.83 5.36-1.83s.34-2.54-.3-2.77l2.21.8a45 45 0 0 1 0 5.93c-.25 1.77-2.78 5.02-2.78 5.75s-5.16 3.84-7.65 3.47s-6.33-.74-8.07-3.54s-3.04-8.35-2.39-10.26s2-1.87 2-1.87M28.33 4.29h-.02a27 27 0 0 1-2.96.82a6 6 0 0 1-1.33.11a3 3 0 0 1-.56-.1l-.24-.1l-.35-.15a4 4 0 0 0-1.7-.32l.22-.15a2.2 2.2 0 0 1 1.4-.3a2.5 2.5 0 0 0 1.54-.35a4 4 0 0 0 1.16-1.04v-.04a.04.04 0 0 0-.05-.02h-.03c-.6.2-1.05.33-1.46.42a3 3 0 0 1-1.01.04a3 3 0 0 0-1.1.1a3 3 0 0 0-.87.52a2.5 2.5 0 0 0-.6.9a8 8 0 0 0-1.1.3a8 8 0 0 0-2.8 1.6a.05.05 0 0 0 .03.07a14 14 0 0 1 2.95-1a5 5 0 0 1 3.03.14a3.4 3.4 0 0 0 1.54.38a6 6 0 0 0 1.56-.29a11 11 0 0 0 2.78-1.46l.02-.05l-.06-.03");
}

.unhjpbbdw {
  fill: var(--svg-color--1e1e1e, #1e1e1e);
  d: path("M21.27 14.04a19 19 0 0 0-2.57.65l-2.44.95a.03.03 0 0 1-.04-.04a3 3 0 0 1 1.06-.92a5 5 0 0 1 1.3-.4a13 13 0 0 1 2.69-.29");
}
</style><ellipse class="d2tkq2bcb"/><path class="p64kkmb2f"/><path class="qs0_5hx0a"/><path class="t8grs0cpv"/><path class="unhjpbbdw"/><path class="nt4lk-bwv"/><path class="ths-2_3ge"/>`,
		"fallback": "vscode-icons:file-type-ninja",
	});
}

export default Component;

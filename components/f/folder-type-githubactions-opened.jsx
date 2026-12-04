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
		"content": `<style>.c30343h_y {
  d: path("M10.457 14.135a3.734 3.734 0 1 0 7.467 0a3.734 3.734 0 1 0-7.467 0m6.642 6.222a2.489 2.489 0 1 0 4.977 0a2.489 2.489 0 1 0-4.977 0m0 6.642a2.489 2.489 0 1 0 4.977 0a2.489 2.489 0 1 0-4.977 0m7.466-6.642a2.489 2.489 0 1 0 4.978 0a2.489 2.489 0 1 0-4.978 0m-4.138-.569l-1.273 1.266l-.619-.619m7.467 0l.618.619l1.28-1.273m-14.96-6.969c0-.327.355-.52.64-.348l2.119 1.336a.412.412 0 0 1 0 .704l-2.12 1.316a.412.412 0 0 1-.632-.356zm.832 5.056v6.222a2.916 2.916 0 0 0 2.901 2.909h.42m-3.314-9.117a2.49 2.49 0 0 0 2.474 2.475h.825m5.02 0h2.468");
}

.cpht77bcj {
  stroke: var(--svg-color--79b8ff, #79b8ff);
  d: path("M24.565 26.999a2.489 2.489 0 1 0 4.978 0a2.489 2.489 0 1 0-4.978 0m-.412 0l-.427.014");
}

.ft8wxwinq {
  fill: none;
  stroke: var(--svg-color--2088ff, #2088ff);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--0-832px, 0.832px);
}

.m22j9mb3t {
  fill: var(--svg-color--8a96a3, #8a96a3);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.x0y-6nz-u {
  fill: var(--svg-color--8a96a3, #8a96a3);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="m22j9mb3t"/><path class="x0y-6nz-u"/><g class="ft8wxwinq"><path class="c30343h_y"/><path class="cpht77bcj"/></g>`,
		"fallback": "vscode-icons:folder-type-githubactions-opened",
	});
}

export default Component;

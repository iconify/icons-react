import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.qc02ievul {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.291 21H4V5h16v6.071M4 9h16M8 3v2m8-2v2m-1 13a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}

.wv45z99ey {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.071h-.959a7.01 7.01 0 0 0-7.75 8.948V21H4V5h16Z");
}
</style><g class="ft5dv1b6b"><path class="wv45z99ey"/><path class="qc02ievul"/></g>`,
		"fallback": "coolicons:calendar-dot-corner-duotone-sharp",
	});
}

export default Component;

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
		"content": `<style>.bk8e3dmlf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 11.126h-.981A4.022 4.022 0 0 0 14 15v5H4V4h16Z");
}

.ft5dv1b6b {
  fill: none;
}

.qlkqvnbya {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 20H4V4h16v7.126M18 15v3m0 3h.01");
}
</style><g class="ft5dv1b6b"><path class="bk8e3dmlf"/><path class="qlkqvnbya"/></g>`,
		"fallback": "coolicons:note-warning-corner-duotone-sharp",
	});
}

export default Component;

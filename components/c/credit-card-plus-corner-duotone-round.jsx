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

.ici09helw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 9v2.535h-.988a4.013 4.013 0 0 0-5.778 2.1a1 1 0 0 1-.599.599A4.004 4.004 0 0 0 11.12 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4");
}

.m_i0x_9en {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535M3 9h18M7 15h4m4 3h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="ici09helw"/><path class="m_i0x_9en"/></g>`,
		"fallback": "coolicons:credit-card-plus-corner-duotone-round",
	});
}

export default Component;

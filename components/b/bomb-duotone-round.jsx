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
		"content": `<style>.e_k4kw4ij {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 11a6.709 6.709 0 1 1-3-3l2-2l3 3Z");
}

.ft5dv1b6b {
  fill: none;
}

.l_m_78blp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16 11a6.708 6.708 0 1 1-3-3l2-2l3 3Zm-9 3a3 3 0 0 1 3-3m6.5-3.5l2.207-2.207A1 1 0 0 0 19 4.586V4a1 1 0 0 1 1-1h1");
}
</style><g class="ft5dv1b6b"><path class="e_k4kw4ij"/><path class="l_m_78blp"/></g>`,
		"fallback": "coolicons:bomb-duotone-round",
	});
}

export default Component;

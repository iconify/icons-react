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

.jt4dconys {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m-3 7h6m-3-3v6");
}

.quolj2bcj {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 11a4 4 0 0 0-3.766 2.635a1 1 0 0 1-.599.599A4.004 4.004 0 0 0 11.12 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2");
}
</style><g class="ft5dv1b6b"><path class="quolj2bcj"/><path class="jt4dconys"/></g>`,
		"fallback": "coolicons:cloud-plus-corner-duotone-round",
	});
}

export default Component;

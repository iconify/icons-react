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

.kb9ud1b7q {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 5v6.535h-1A4 4 0 0 0 18.205 11h-.41a4 4 0 0 0-3.561 2.636a1 1 0 0 1-.599.599A4.003 4.003 0 0 0 11.12 19H3V5Z");
}

.t4k_b2b6k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H3V5h18v6.535M3 5l6 6h6l6-6m-6 13h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="kb9ud1b7q"/><path class="t4k_b2b6k"/></g>`,
		"fallback": "coolicons:mail-plus-corner-duotone-sharp",
	});
}

export default Component;

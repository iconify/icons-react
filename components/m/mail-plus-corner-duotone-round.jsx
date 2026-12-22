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
		"content": `<style>.aaonlobds {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535M4 7l3 3c.64.64 1.72 1 3 1h4c1.28 0 2.36-.36 3-1l3-3m-5 11h6m-3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.nw5tuo5ha {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.535h-1A4 4 0 0 0 18.205 11h-.41a4 4 0 0 0-3.561 2.636a1 1 0 0 1-.599.599A4.003 4.003 0 0 0 11.12 19H7a4 4 0 0 1-4-4Z");
}
</style><g class="ft5dv1b6b"><path class="nw5tuo5ha"/><path class="aaonlobds"/></g>`,
		"fallback": "coolicons:mail-plus-corner-duotone-round",
	});
}

export default Component;

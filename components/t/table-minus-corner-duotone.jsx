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

.kgy9h6d7s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M4 9h16M4 15h7.126M12 4v5m3 8h6");
}

.tktbhmncb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.535 14h-.409v1H11v5H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-5a3.99 3.99 0 0 0-3.465 2Z");
}
</style><g class="ft5dv1b6b"><path class="tktbhmncb"/><path class="kgy9h6d7s"/></g>`,
		"fallback": "coolicons:table-minus-corner-duotone",
	});
}

export default Component;

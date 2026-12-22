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

.j4may4rai {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M11.535 14h-.409v1H11v5H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5h-5a3.99 3.99 0 0 0-3.465 2Z");
}

.lxgfc0j6p {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 20H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5M4 9h16M4 15h7.126M12 4v5m3 8h6");
}
</style><g class="ft5dv1b6b"><path class="j4may4rai"/><path class="lxgfc0j6p"/></g>`,
		"fallback": "coolicons:table-minus-corner-duotone-round",
	});
}

export default Component;

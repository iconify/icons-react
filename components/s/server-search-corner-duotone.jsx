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

.ny61rvb_u {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2m-9 8.725a6.84 6.84 0 0 0-.755 4.318V20H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h7Z");
}

.p0biro7_w {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm-.755 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6.865M7 7zm0 10zm13 3a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}
</style><g class="ft5dv1b6b"><path class="ny61rvb_u"/><path class="p0biro7_w"/></g>`,
		"fallback": "coolicons:server-search-corner-duotone",
	});
}

export default Component;

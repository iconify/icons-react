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
		"content": `<style>.cbjacn9xr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6c0 1.657 2.686 3 6 3s6-1.343 6-3s-2.686-3-6-3s-6 1.343-6 3m0 0v10c0 1.657 2.686 3 6 3c.807 0 1.577-.08 2.28-.224m3.72-7.55V6M3 11c0 1.657 2.686 3 6 3s6-1.343 6-3m0 6h6");
}
</style><path class="cbjacn9xr"/>`,
		"fallback": "coolicons:database-minus-corner-round",
	});
}

export default Component;

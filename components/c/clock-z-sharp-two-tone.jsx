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
		"content": `<style>.d1g_ejb3z {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 1C12.5523 1 13 1.4477 13 2L13 8C13 9.6569 14.3431 11 16 11L22 11C22.5523 11 23 11.4477 23 12C23 18.0751 18.0751 23 12 23C5.9249 23 1 18.0751 1 12C1 5.9249 5.9249 1 12 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.y6aqkoqbt {
  d: path("M13 2L12 2C6.4771 2 2 6.4772 2 12C2 17.5229 6.4771 22 12 22C17.5228 22 22 17.5229 22 12L22 11M12 18.5L12 12L8.4855 6.1425M15 2L22 2L16 8L23 8");
}
</style><g class="gp_8x1bzb"><path class="d1g_ejb3z"/><path class="y6aqkoqbt"/></g>`,
		"fallback": "keyline-icons:clock-z-sharp-two-tone",
	});
}

export default Component;

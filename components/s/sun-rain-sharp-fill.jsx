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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.l06l4okxe {
  fill: currentColor;
  d: path("M6.5 13V12C6.5 8.9627 8.9627 6.5 12 6.5C15.0373 6.5 17.5 8.9627 17.5 12V13Z");
  stroke: none;
}

.wq1899vfl {
  d: path("M1 12H4.5M19.5 12H23M4.636 4.636L6.282 6.282M19.364 4.636L17.718 6.282M12 4.5V1M3 16H21M7.276 19.447L5.724 22.553M12.276 19.447L10.724 22.553M17.276 19.447L15.724 22.553");
}
</style><g class="gp_8x1bzb"><path class="l06l4okxe"/><path class="wq1899vfl"/></g>`,
		"fallback": "keyline-icons:sun-rain-sharp-fill",
	});
}

export default Component;

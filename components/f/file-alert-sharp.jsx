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
		"content": `<style>.gdam27b5p {
  d: path("M11 22L4 22L4 2L14 2L20 8L20 13M14 2L14 8L20 8M17 15L17 19");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nx_se2bof {
  fill: currentColor;
  d: path("M18 22C18 22.5523 17.5523 23 17 23C16.4477 23 16 22.5523 16 22C16 21.4477 16.4477 21 17 21C17.5523 21 18 21.4477 18 22Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="gdam27b5p"/><path class="nx_se2bof"/></g>`,
		"fallback": "keyline-icons:file-alert-sharp",
	});
}

export default Component;

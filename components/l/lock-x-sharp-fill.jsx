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

.qk_54ubaf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M3 10C3 9.4477 3.4477 9 4 9L20 9C20.5523 9 21 9.4477 21 10L21 22C21 22.5523 20.5523 23 20 23L4 23C3.4477 23 3 22.5523 3 22ZM13.4142 16L15 14.4142L13.5858 13L12 14.5858L10.4142 13L9 14.4142L10.5858 16L9 17.5858L10.4142 19L12 17.4142L13.5858 19L15 17.5858Z");
  stroke: none;
}

.w3aaq-w9x {
  d: path("M7.5 11L7.5 6.5C7.5 4.0147 9.5147 2 12 2C14.4853 2 16.5 4.0147 16.5 6.5L16.5 11");
}
</style><g class="gp_8x1bzb"><path class="w3aaq-w9x"/><path clip-rule="evenodd" class="qk_54ubaf"/></g>`,
		"fallback": "keyline-icons:lock-x-sharp-fill",
	});
}

export default Component;

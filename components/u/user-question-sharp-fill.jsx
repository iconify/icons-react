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
		"content": `<style>.bptmxumgf {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M9 2C11.071 2 13 3.929 13 6C13 8.071 11.071 10 9 10C6.929 10 5 8.071 5 6C5 3.929 6.929 2 9 2ZM8 12H10C13.728 12 17 15.272 17 19V21C17 21.552 16.552 22 16 22H2C1.448 22 1 21.552 1 21V19C1 15.272 4.272 12 8 12Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p-flpbcit {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M21.4 11C21.4 11.5523 20.9523 12 20.4 12C19.8477 12 19.4 11.5523 19.4 11C19.4 10.4477 19.8477 10 20.4 10C20.9523 10 21.4 10.4477 21.4 11Z");
  stroke: none;
}

.s0h1_nbgv {
  d: path("M18.8 5.6L18.8 4.6C18.8 3.7164 19.5164 3 20.4 3C21.2836 3 22 3.7164 22 4.6C22 5.2459 21.6116 5.8285 21.0154 6.0769C20.6427 6.2322 20.4 6.5963 20.4 7L20.4 8");
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="bptmxumgf"/><path class="s0h1_nbgv"/><path clip-rule="evenodd" class="p-flpbcit"/></g>`,
		"fallback": "keyline-icons:user-question-sharp-fill",
	});
}

export default Component;

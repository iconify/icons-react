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
		"content": `<style>.ammxlfbzf {
  d: path("M19 19L19 22L5 22L5 5M15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 13.3431 10.3431 12 12 12M1.7071 1.7071L22.2929 22.2929");
}

.cfas78tou {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  fill-rule: evenodd;
  d: path("M20 20L20 22C20 22.5523 19.5523 23 19 23L5 23C4.4477 23 4 22.5523 4 22L4 4ZM4.702 1.0451C4.7961 1.0158 4.8962 1 5 1L19 1C19.5523 1 20 1.4477 20 2L20 16.3431Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="cfas78tou"/><path class="ammxlfbzf"/></g>`,
		"fallback": "keyline-icons:speaker-off-sharp-two-tone",
	});
}

export default Component;

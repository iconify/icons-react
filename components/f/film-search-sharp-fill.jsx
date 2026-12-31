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
		"content": `<style>.bq54s0b0i {
  d: path("M21 4.5C21 5.8807 19.8807 7 18.5 7C17.1193 7 16 5.8807 16 4.5C16 3.1193 17.1193 2 18.5 2C19.8807 2 21 3.1193 21 4.5ZM20.2678 6.2678L22.2929 8.2929");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t9kv5vbnp {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8 12.0001L20 12C20.5523 12 21 12.4477 21 13L21 22C21 22.5523 20.5523 23 20 23L2 23C1.4477 23 1 22.5523 1 22L1 4C1 3.4477 1.4477 3 2 3L10 3L10 5.0001L8 5.0001ZM8 14L8 21L14 21L14 14ZM3 7.5L3 9.5L6 9.5L6 7.5ZM3 12L3 14L6 14L6 12ZM3 16.5L3 18.5L6 18.5L6 16.5ZM16 16.5L16 18.5L19 18.5L19 16.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="t9kv5vbnp"/><path class="bq54s0b0i"/></g>`,
		"fallback": "keyline-icons:film-search-sharp-fill",
	});
}

export default Component;

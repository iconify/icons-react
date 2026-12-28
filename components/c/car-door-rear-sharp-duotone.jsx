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

.oxsh9l7sz {
  d: path("M10.5 15L15.5 15");
}

.q5p3aywnx {
  fill: currentColor;
  d: path("M6.0347 10L14.1504 4L20 4L20 10Z");
  stroke: none;
}

.zsedkibbq {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22 12L22 3C22 2.4477 21.5523 2 21 2L13.8209 2C13.6069 2 13.3985 2.0687 13.2264 2.1959L2.4055 10.1959C2.1505 10.3845 2 10.6828 2 11L2 15C2 15.5523 2.4477 16 3 16C5.7614 16 8 18.2386 8 21C8 21.5523 8.4477 22 9 22L21 22C21.5523 22 22 21.5523 22 21Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="zsedkibbq"/><path class="q5p3aywnx"/><path class="oxsh9l7sz"/></g>`,
		"fallback": "keyline-icons:car-door-rear-sharp-duotone",
	});
}

export default Component;

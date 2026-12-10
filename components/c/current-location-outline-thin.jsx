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
		"content": `<style>.bt-2ltbvu {
  d: path("M5.42 14.11a7 7 0 0 1 13.16 0");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.kjd-m8bgv {
  d: path("M2.6 13.08a10 10 0 0 1 18.8 0");
}

.lb000lblg {
  d: path("M9 16.5a3 3 0 1 0 6 0 3 3 0 1 0 -6 0");
}
</style><g class="hntgybcog"><path class="lb000lblg"/><path class="bt-2ltbvu"/><path class="kjd-m8bgv"/></g>`,
		"fallback": "iconmind:current-location-outline-thin",
	});
}

export default Component;

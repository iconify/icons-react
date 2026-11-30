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
		"content": `<style>.bacqutpgf {
  d: path("M18.9954 7.5C18.9954 5.2 17.1954 3.5 14.9954 3.5C12.7954 3.5 11.1954 5 10.7954 7C10.3954 9 8.69541 10.5 6.19541 10.5H3.19541C2.59541 10.5 2.29541 11.2 2.79541 11.6L5.19541 13.8C5.99541 16.5 8.69541 18.2 11.9954 18.2C16.1954 18.2 18.9954 15.2 18.9954 11.2V7.5Z");
}

.bun-tacuc {
  d: path("M15.6953 6.8H15.6954");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.o6dlxmdyp {
  d: path("M9.19531 13C10.3953 14.8 13.3953 14.8 14.7953 12.8");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.um8nktc6h {
  d: path("M10.6953 18.1088V20.5");
}

.yh3rjvbpt {
  d: path("M14.1953 17.8984V20.5");
}

.yhe65mbuv {
  d: path("M18.9863 7.2088C20.0863 7.3588 21.596 7.15 21.446 7.8C21.596 8.45 20.096 8.2391 18.996 8.3891");
}
</style><g class="hntgybcog"><path class="bacqutpgf"/><path class="um8nktc6h"/><path class="yh3rjvbpt"/><path class="o6dlxmdyp"/><path class="bun-tacuc"/><path class="yhe65mbuv"/></g>`,
		"fallback": "solar:bird-line-duotone",
	});
}

export default Component;

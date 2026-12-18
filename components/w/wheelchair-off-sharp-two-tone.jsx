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
		"content": `<style>.beu5rpb2l {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 4C13 2.9 12.105 2 11 2C9.895 2 9 2.9 9 4C9 5.1 9.895 6 11 6C12.105 6 13 5.1 13 4Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ns-08qbnw {
  stroke-opacity: 0.4;
  d: path("M5.0896 13.9606C5.3262 12.6056 6.0176 11.4107 7 10.53L7.333 10.23");
}

.opyk0kh1d {
  d: path("M15.079 19.43L14.694 19.73C13.639 20.55 12.339 21 11 21C8.8309 21 6.9308 19.8476 5.8768 18.1232M11 13L11 15L17.101 15L19.054 20.67M13 11L16 11M22.2929 1.7071L1.7071 22.2929");
}
</style><g class="gp_8x1bzb"><path class="beu5rpb2l"/><path class="opyk0kh1d"/><path class="ns-08qbnw"/></g>`,
		"fallback": "keyline-icons:wheelchair-off-sharp-two-tone",
	});
}

export default Component;

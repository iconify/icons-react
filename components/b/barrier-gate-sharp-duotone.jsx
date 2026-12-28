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

.jb6u9jb9r {
  d: path("M1 21L9 21");
}

.lj5o9tbur {
  fill: currentColor;
  d: path("M2 21L2 3C2 2.4477 2.4477 2 3 2L7 2C7.5523 2 8 2.4477 8 3L8 21ZM12.532 7L14.768 7L11.268 14L9.032 14ZM17.532 7L19.768 7L16.268 14L14.032 14Z");
  stroke: none;
}

.oq9x02bfl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 7L22 7C22.5523 7 23 7.4477 23 8L23 13C23 13.5523 22.5523 14 22 14L7 14Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="oq9x02bfl"/><path class="lj5o9tbur"/><path class="jb6u9jb9r"/></g>`,
		"fallback": "keyline-icons:barrier-gate-sharp-duotone",
	});
}

export default Component;

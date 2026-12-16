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
		"content": `<style>.fvbfmbcyv {
  d: path("M18 4C20.2091 4 22 5.7909 22 8C22 10.2091 20.2091 12 18 12C15.7909 12 14 10.2091 14 8C14 5.7909 15.7909 4 18 4Z");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ig5mu0dxr {
  fill: currentColor;
  d: path("M18 7C18.5523 7 19 7.4477 19 8C19 8.5523 18.5523 9 18 9C17.4477 9 17 8.5523 17 8C17 7.4477 17.4477 7 18 7Z");
  stroke: none;
}

.v9xzsubcj {
  stroke-opacity: 0.4;
  d: path("M4 16L4 4L11 4M2 16L22 16L22 20L2 20L2 16Z");
}
</style><g class="gp_8x1bzb"><path class="v9xzsubcj"/><path class="fvbfmbcyv"/><path class="ig5mu0dxr"/></g>`,
		"fallback": "keyline-icons:laptop-record-sharp-duotone",
	});
}

export default Component;

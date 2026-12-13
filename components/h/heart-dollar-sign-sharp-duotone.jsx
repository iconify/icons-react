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
		"content": `<style>.es7yio-kf {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.3505 21.7604C6.8469 17.9139 1 14.3082 1 8.75C1 5.1476 4.2844 2 8 2C9.4261 2 10.8308 2.479 12 3.2568C13.1692 2.479 14.5739 2 16 2C19.4551 2 22.5374 4.7217 22.9526 8L13 8L13 20.3972L11.6311 22L11.3505 21.7604Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ibi5w1alu {
  d: path("M22.5 12L18 12C16.8954 12 16 12.8954 16 14C16 15.1046 16.8954 16 18 16L20 16C21.1046 16 22 16.8954 22 18C22 19.1046 21.1046 20 20 20L15.5 20M19 10L19 12M19 20L19 22");
}
</style><g class="gp_8x1bzb"><path class="es7yio-kf"/><path class="ibi5w1alu"/></g>`,
		"fallback": "keyline-icons:heart-dollar-sign-sharp-duotone",
	});
}

export default Component;

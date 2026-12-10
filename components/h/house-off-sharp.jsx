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
		"content": `<style>.r3j3drbca {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1.6141 11.0785L2 10.7782L6.9366 6.9366M9.3286 5.0751L12 2.9963L22 10.7782L22.3859 11.0785M4 9.2218L4 21L20 21L20 20M20 15.3431L20 9.2218M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="r3j3drbca"/>`,
		"fallback": "keyline-icons:house-off-sharp",
	});
}

export default Component;

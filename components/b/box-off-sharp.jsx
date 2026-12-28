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
		"content": `<style>.cja22bsho {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14.6973 10.6103L22 6.8477M8.0538 3.913L12 2L22 6.8477L22 17.1523M12 12L12 22M18.735 18.735L12 22L2 17.1523L2 6.8477L5.265 5.265M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="cja22bsho"/>`,
		"fallback": "keyline-icons:box-off-sharp",
	});
}

export default Component;

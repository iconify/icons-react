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
		"content": `<style>.b_rw_pg3y {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6.6569 2L22 2L22 14L18.6569 14M15.6 15.6L14 22L9 22L8 14L2 14L5.2727 5.2727M16 11.3431L16 2M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="b_rw_pg3y"/>`,
		"fallback": "keyline-icons:thumbs-down-off-sharp",
	});
}

export default Component;

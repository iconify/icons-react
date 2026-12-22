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
		"content": `<style>.s43m1807e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H7A5 5 0 0 1 7 9c1.912-6.693 10.223-6.072 10.949.987M14 21v-3l4-4l3 3l-4 4Z");
}
</style><path class="s43m1807e"/>`,
		"fallback": "coolicons:cloud-edit-corner-sharp",
	});
}

export default Component;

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
		"content": `<style>.bdedyrbba {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.25 10.25L2 18.5L2 22L5.5 22L7 20.5L9.5 20.5L9.5 18L12 18L12 15.5L13.75 13.75M17.9524 13.6752C20.3076 12.8651 22 10.6302 22 8C22 4.6863 19.3137 2 16 2C13.3698 2 11.1349 3.6924 10.3248 6.0476M14.7071 9.2929L17.2929 6.7071M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="bdedyrbba"/>`,
		"fallback": "keyline-icons:key-round-off-sharp",
	});
}

export default Component;

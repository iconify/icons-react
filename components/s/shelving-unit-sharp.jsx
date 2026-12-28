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
		"content": `<style>.kqp_p9bdz {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M1 3L23 3M1 11L23 11M1 19L23 19M5 3L5 22M19 3L19 22M9 11L9 7L14 7L14 11M15 17C15 18.1046 14.1046 19 13 19C11.8954 19 11 18.1046 11 17C11 15.8954 11.8954 15 13 15C14.1046 15 15 15.8954 15 17Z");
}
</style><path class="kqp_p9bdz"/>`,
		"fallback": "keyline-icons:shelving-unit-sharp",
	});
}

export default Component;

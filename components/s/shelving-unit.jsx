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
		"content": `<style>.ypqqc57ku {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 3L22 3M2 11L22 11M2 19L22 19M5 3L5 21M19 3L19 21M9 11L9 8C9 7.4477 9.4477 7 10 7L13 7C13.5523 7 14 7.4477 14 8L14 11M15 17C15 18.1046 14.1046 19 13 19C11.8954 19 11 18.1046 11 17C11 15.8954 11.8954 15 13 15C14.1046 15 15 15.8954 15 17Z");
}
</style><path class="ypqqc57ku"/>`,
		"fallback": "keyline-icons:shelving-unit",
	});
}

export default Component;

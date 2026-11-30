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
		"content": `<style>.p-iuncr_v {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6.6569 2L7.6569 2L19 2L19 13.3431L19 14.3431M19 19L19 22L5 22L5 5M15 15C15 16.6569 13.6569 18 12 18C10.3431 18 9 16.6569 9 15C9 13.3431 10.3431 12 12 12M1.7071 1.7071L22.2929 22.2929");
}
</style><path class="p-iuncr_v"/>`,
		"fallback": "keyline-icons:speaker-off-sharp",
	});
}

export default Component;

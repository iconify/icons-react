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
		"content": `<style>.os1_8f9sk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 3L18 3C19.6569 3 21 4.3431 21 6L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18L3 6C3 4.3431 4.3431 3 6 3ZM12 16.5C9.7188 14.5517 7 12.875 7 10.375C7 8.7872 8.3431 7.5 10 7.5C10.75 7.5 11.4213 7.773 12 8.25C12.5787 7.773 13.25 7.5 14 7.5C15.6569 7.5 17 8.7872 17 10.375C17 12.875 14.2812 14.5517 12 16.5Z");
}
</style><path class="os1_8f9sk"/>`,
		"fallback": "keyline-icons:square-heart",
	});
}

export default Component;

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
		"content": `<style>.qltnizhqt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6C3 4.3431 4.3431 3 6 3L18 3C19.6569 3 21 4.3431 21 6L21 18C21 19.6569 19.6569 21 18 21L6 21C4.3431 21 3 19.6569 3 18ZM14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5C13.3807 9.5 14.5 10.6193 14.5 12ZM15.375 12L15.75 12M14.3865 14.3865L14.6517 14.6517M12 15.375L12 15.75M9.6135 14.3865L9.3483 14.6517M8.625 12L8.25 12M9.6135 9.6135L9.3483 9.3483M12 8.625L12 8.25M14.3865 9.6135L14.6517 9.3483");
}
</style><path class="qltnizhqt"/>`,
		"fallback": "keyline-icons:square-cog",
	});
}

export default Component;

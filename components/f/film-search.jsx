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
		"content": `<style>.t3npq-b4a {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M20 13L20 19C20 20.6569 18.6569 22 17 22L5 22C3.3431 22 2 20.6569 2 19L2 7C2 5.3431 3.3431 4 5 4L9 4M7 4L7 22M15 13L15 22M2 13L20 13M2 8.5L7 8.5M2 17.5L7 17.5M15 17.5L20 17.5M21 4.5C21 5.8807 19.8807 7 18.5 7C17.1193 7 16 5.8807 16 4.5C16 3.1193 17.1193 2 18.5 2C19.8807 2 21 3.1193 21 4.5ZM20.5 6.5L22 8");
}
</style><path class="t3npq-b4a"/>`,
		"fallback": "keyline-icons:film-search",
	});
}

export default Component;

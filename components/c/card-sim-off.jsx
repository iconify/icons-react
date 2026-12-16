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
		"content": `<style>.ijh4h874y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7.6569 2L13.1716 2C13.702 2 14.2107 2.2107 14.5858 2.5858L18.4142 6.4142C18.7893 6.7893 19 7.298 19 7.8284L19 13.3431M19 19L19 20C19 21.1046 18.1046 22 17 22L7 22C5.8954 22 5 21.1046 5 20L5 5M15 15L15 17C15 17.5523 14.5523 18 14 18L10 18C9.4477 18 9 17.5523 9 17L9 13C9 12.4477 9.4477 12 10 12L12 12M2 2L22 22");
}
</style><path class="ijh4h874y"/>`,
		"fallback": "keyline-icons:card-sim-off",
	});
}

export default Component;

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
		"content": `<style>.l3hk7hbyn {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.8 2L14.2 2L16 7L8 7L9.8 2ZM12 16C16.9707 16 21 17.3431 21 19C21 20.6569 16.9707 22 12 22C7.0293 22 3 20.6569 3 19C3 17.3431 7.0293 16 12 16ZM7.75 10.35L3.8432 17.7321M16.25 10.35L20.1568 17.7321");
}
</style><path class="l3hk7hbyn"/>`,
		"fallback": "keyline-icons:spotlight-sharp",
	});
}

export default Component;

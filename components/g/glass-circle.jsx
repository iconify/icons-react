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
		"content": `<style>.rha3mmbch {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M16 7.1515L16 5C16 3.3431 14.6569 2 13 2L5 2C3.3431 2 2 3.3431 2 5L2 13C2 14.6569 3.3431 16 5 16L7.1515 16M22 14.5C22 18.6421 18.6421 22 14.5 22C10.3579 22 7 18.6421 7 14.5C7 10.3579 10.3579 7 14.5 7C18.6421 7 22 10.3579 22 14.5ZM16 11.3377L16 13C16 14.6569 14.6569 16 13 16L11.3377 16");
}
</style><path class="rha3mmbch"/>`,
		"fallback": "keyline-icons:glass-circle",
	});
}

export default Component;

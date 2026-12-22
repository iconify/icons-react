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
		"content": `<style>.jluosz08i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H4V5h16v8M4 9h16M8 3v2m8-2v2m-1 12h6");
}
</style><path class="jluosz08i"/>`,
		"fallback": "coolicons:calendar-minus-corner-sharp",
	});
}

export default Component;

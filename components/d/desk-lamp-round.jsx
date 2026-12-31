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
		"content": `<style>.mapuwubdf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10 7l2.521-2.521a1 1 0 0 1 1.101-.212l4.54 1.945a1.354 1.354 0 0 1 .424 2.202l-4.172 4.172a1.354 1.354 0 0 1-2.202-.424zM8 21l-2.592-6.91a2 2 0 0 1 .337-1.984L10 7M4 21h9");
}
</style><path class="mapuwubdf"/>`,
		"fallback": "coolicons:desk-lamp-round",
	});
}

export default Component;

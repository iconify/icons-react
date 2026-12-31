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
		"content": `<style>.ymkmdjcqo {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 14L10 14L10 21L3 21ZM3 3L10 3L10 10L3 10ZM14 3L21 3L21 10L14 10ZM14 18L22 18");
}
</style><path class="ymkmdjcqo"/>`,
		"fallback": "keyline-icons:grid-squares-minus-sharp",
	});
}

export default Component;

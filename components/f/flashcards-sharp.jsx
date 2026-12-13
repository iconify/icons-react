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
		"content": `<style>.cvby39leo {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 7L14 7L14 22L2 22L2 7ZM10.3038 2.9897L10.5505 2L22 4.8547L18.3712 19.4091");
}
</style><path class="cvby39leo"/>`,
		"fallback": "keyline-icons:flashcards-sharp",
	});
}

export default Component;

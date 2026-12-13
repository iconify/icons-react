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
		"content": `<style>.jsiqdachp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 9C2 7.8954 2.8954 7 4 7L12 7C13.1046 7 14 7.8954 14 9L14 20C14 21.1046 13.1046 22 12 22L4 22C2.8954 22 2 21.1046 2 20L2 9ZM10.5048 3C10.9394 2.2465 11.8349 1.839 12.721 2.0599L20.4834 3.9953C21.5551 4.2625 22.2073 5.348 21.9401 6.4198L19.279 17.093C19.1099 17.7711 18.6133 18.2813 17.9998 18.4969");
}
</style><path class="jsiqdachp"/>`,
		"fallback": "keyline-icons:flashcards",
	});
}

export default Component;

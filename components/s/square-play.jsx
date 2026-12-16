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
		"content": `<style>.iuch8j7ix {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6C3 4.343146 4.343146 3 6 3L18 3C19.656854 3 21 4.343146 21 6L21 18C21 19.656854 19.656854 21 18 21L6 21C4.343146 21 3 19.656854 3 18ZM8.4627 9.1055C8.4627 8.3201 9.3267 7.8413 9.9927 8.2575L15.3023 11.576C15.6156 11.7718 15.6156 12.2282 15.3023 12.424L9.9927 15.7425C9.3267 16.1587 8.4627 15.6799 8.4627 14.8945Z");
}
</style><path class="iuch8j7ix"/>`,
		"fallback": "keyline-icons:square-play",
	});
}

export default Component;

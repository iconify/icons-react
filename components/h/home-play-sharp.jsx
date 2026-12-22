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
		"content": `<style>.beivvj7me {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 3L21 9.95V21H3V9.95L12 3ZM9.498 9.28L15.874 13.5L9.498 17.72V9.28Z");
}
</style><path class="beivvj7me"/>`,
		"fallback": "keyline-icons:home-play-sharp",
	});
}

export default Component;

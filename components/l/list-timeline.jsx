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
		"content": `<style>.s29g4mbdl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4.5 3C5.8807 3 7 4.1193 7 5.5C7 6.8807 5.8807 8 4.5 8C3.1193 8 2 6.8807 2 5.5C2 4.1193 3.1193 3 4.5 3ZM4.5 16C5.8807 16 7 17.1193 7 18.5C7 19.8807 5.8807 21 4.5 21C3.1193 21 2 19.8807 2 18.5C2 17.1193 3.1193 16 4.5 16ZM4.5 8L4.5 16M12 3.5L22 3.5M12 7.5L18 7.5M12 16.5L22 16.5M12 20.5L18 20.5");
}
</style><path class="s29g4mbdl"/>`,
		"fallback": "keyline-icons:list-timeline",
	});
}

export default Component;

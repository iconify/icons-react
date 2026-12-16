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
		"content": `<style>.s-3yepber {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 11L13 11L13 21L3 21L3 11ZM15.7071 8.2929L20.8243 3.1757M16 3L21 3L21 8M3 7L3 3L7 3M9 3L14 3M21 10L21 15M21 17L21 21L17 21");
}
</style><path class="s-3yepber"/>`,
		"fallback": "keyline-icons:scale-up-sharp",
	});
}

export default Component;

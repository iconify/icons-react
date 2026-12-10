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
		"content": `<style>.yhxf3ebjx {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6 2L15 2L15 10L6 10C3.7909 10 2 8.2091 2 6C2 3.7909 3.7909 2 6 2ZM15 3.5L19 3.5L19 8.5L15 8.5M19 6L23 6M7 10L5 19L10 19L11 10M10.5556 14L14 14M7.5 19C7.5 21 6 22 4 22L1 22");
}
</style><path class="yhxf3ebjx"/>`,
		"fallback": "keyline-icons:drill-sharp",
	});
}

export default Component;

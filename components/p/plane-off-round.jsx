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
		"content": `<style>.e75htvbmd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 7l2-2c2-2 3-2 4-1s1 2-1 4l-2 2m.333 6.333l.392 1.568a2 2 0 0 1-.526 1.9L17 20a1.16 1.16 0 0 1-1.784-.177L12 15l-3 2v2.293c0 .453-.18.887-.5 1.207a.58.58 0 0 1-.892-.088L6 18l-2.412-1.608A.58.58 0 0 1 3.5 15.5c.32-.32.754-.5 1.207-.5H7l2-3l-4.823-3.216A1.16 1.16 0 0 1 4 7l.2-.2a2 2 0 0 1 1.899-.525l1.568.392M3 2l19 19");
}
</style><path class="e75htvbmd"/>`,
		"fallback": "coolicons:plane-off-round",
	});
}

export default Component;

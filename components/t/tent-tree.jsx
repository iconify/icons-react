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
		"content": `<style>.xxndwrbcg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m3 21l7-14m3 14L6 7M3 21h18M20 8l.859 6.01A.867.867 0 0 1 20 15h-4a.867.867 0 0 1-.859-.99L16 8a.566.566 0 0 1-.486-.857l1.971-3.286a.6.6 0 0 1 1.03 0l1.97 3.286A.566.566 0 0 1 20 8m-2 7v6");
}
</style><path class="xxndwrbcg"/>`,
		"fallback": "coolicons:tent-tree",
	});
}

export default Component;

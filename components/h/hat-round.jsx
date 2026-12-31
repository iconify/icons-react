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
		"content": `<style>.d4icsr_jh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 12.64l1.423-4.725a1.684 1.684 0 0 1 2.366-1.02l1.317.658a2 2 0 0 0 1.788 0l1.317-.659a1.684 1.684 0 0 1 2.366 1.021L18 12.64M12 12c5 0 9 1 9 3s-4 3-9 3s-9-1-9-3s4-3 9-3");
}
</style><path class="d4icsr_jh"/>`,
		"fallback": "coolicons:hat-round",
	});
}

export default Component;

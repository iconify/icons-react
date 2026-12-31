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
		"content": `<style>.ge43_pprw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8.6569 3L19 3C20.6569 3 22 4.3431 22 6L22 14C22 14.6608 21.7863 15.2718 21.4243 15.7675M17 17L5 17C3.3431 17 2 15.6569 2 14L2 6C2 4.9153 2.5756 3.965 3.4381 3.4381M12 17L12 21M8 21L16 21M2 2L22 22");
}
</style><path class="ge43_pprw"/>`,
		"fallback": "keyline-icons:monitor-2-off",
	});
}

export default Component;

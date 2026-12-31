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
		"content": `<style>.i4_4wwbrx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h5a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V6a2 2 0 0 1 2-2h5zm0 4q1 1 2 1a1 1 0 0 1 1 1c0 2-1 3-3 4c-2-1-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}
</style><path class="i4_4wwbrx"/>`,
		"fallback": "coolicons:folder-shield-round",
	});
}

export default Component;

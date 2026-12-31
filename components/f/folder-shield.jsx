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
		"content": `<style>.m3rxwybzs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5zm0 4q1 1 2 1a1 1 0 0 1 1 1c0 2-1 3-3 4c-2-1-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}
</style><path class="m3rxwybzs"/>`,
		"fallback": "coolicons:folder-shield",
	});
}

export default Component;

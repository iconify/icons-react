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
		"content": `<style>.t-jc8gzqe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-7 3q1 1 2 1a1 1 0 0 1 1 1c0 2-1 3-3 4c-2-1-3-2-3-4a1 1 0 0 1 1-1q1 0 2-1");
}
</style><path class="t-jc8gzqe"/>`,
		"fallback": "coolicons:file-shield",
	});
}

export default Component;

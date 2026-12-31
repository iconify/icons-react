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
		"content": `<style>.onafuhbgh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 6h5a4 4 0 0 1 4 4v6m-2.354 3.646A4 4 0 0 1 17 20H7a4 4 0 0 1-4-4V6c0-.552.224-1.052.586-1.414M9 4h1l2 2M2 3l19 19");
}
</style><path class="onafuhbgh"/>`,
		"fallback": "coolicons:folder-off-round",
	});
}

export default Component;

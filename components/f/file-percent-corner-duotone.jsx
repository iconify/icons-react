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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.kcnmm3b5s {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4m8-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m2 6l-6 6m0-6h.01M21 21h-.01");
}

.oggaciutp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2h-4a4 4 0 0 0-4 4v6H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}
</style><g class="ft5dv1b6b"><path class="oggaciutp"/><path class="kcnmm3b5s"/></g>`,
		"fallback": "coolicons:file-percent-corner-duotone",
	});
}

export default Component;

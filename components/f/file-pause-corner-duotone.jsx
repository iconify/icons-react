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

.r9cqc2bnb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2h-3a4 4 0 0 0-4 4v6H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}

.tikgtg2xd {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5m7-10V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-3 6v6m4-6v6");
}
</style><g class="ft5dv1b6b"><path class="r9cqc2bnb"/><path class="tikgtg2xd"/></g>`,
		"fallback": "coolicons:file-pause-corner-duotone",
	});
}

export default Component;

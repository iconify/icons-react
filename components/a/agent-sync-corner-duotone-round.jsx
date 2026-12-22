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

.togq6oj_f {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3M3 17v-2a4 4 0 0 1 4-4h4a3.97 3.97 0 0 1 2.281.714l-.554.796q-.558.537-.996 1.174l-.012.018l-.033.049A4 4 0 0 0 11 16v5H7a4 4 0 0 1-4-4");
}

.wuo18ccyz {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 21q0 0 0 0H7a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 2.281.714M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m12 17a3.605 3.605 0 0 1-6 0m2 0h-2v2m0-6a3.605 3.605 0 0 1 6 0m-2 0h2v-2");
}
</style><g class="ft5dv1b6b"><path class="togq6oj_f"/><path class="wuo18ccyz"/></g>`,
		"fallback": "coolicons:agent-sync-corner-duotone-round",
	});
}

export default Component;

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

.p1iinxigh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.471 21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8c.741 0 1.388.403 1.734 1M9 11V9m-2 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m11 17a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.vx3m5ibuv {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m2.731 6a6.83 6.83 0 0 0-3.26 8.022V21H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h8c.718 0 1.375.377 1.731 1");
}
</style><g class="ft5dv1b6b"><path class="vx3m5ibuv"/><path class="p1iinxigh"/></g>`,
		"fallback": "coolicons:agent-search-corner-duotone",
	});
}

export default Component;

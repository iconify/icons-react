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

.lwgtk3bld {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10.25 21H3V11h11.114M9 11V9m-3 6v2m4-2v2M9 3c0 1 2 3 3 3c-1 0-3 2-3 3c0-1-2-3-3-3c1 0 3-2 3-3m5 15a4 4 0 1 0 8 0a4 4 0 0 0-8 0m4-1v1h1");
}

.ule6xjajp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M12 6c-1.005.002-2.998 1.995-3 3c-.002-1.005-1.995-2.998-3-3c1.005-.002 2.998-1.995 3-3c.002 1.005 1.995 2.998 3 3m2.114 5a8.005 8.005 0 0 0-3.864 9.012V21H3V11Z");
}
</style><g class="ft5dv1b6b"><path class="ule6xjajp"/><path class="lwgtk3bld"/></g>`,
		"fallback": "coolicons:agent-clock-corner-duotone-sharp",
	});
}

export default Component;

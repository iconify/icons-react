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

.h-c74qyit {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 8v10a2 2 0 0 0 2 2h5.127M20 11.127V8M4 8l1-2c.613-1.226 1.387-2 2-2h10c.613 0 1.387.774 2 2l1 2M4 8h16m-5 10h6m-3-3v6");
}

.k403_5ifs {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 6c.339-.676 1.145-1.998 2-2h10c.855.002 1.661 1.324 2 2l1 2H4Z");
}
</style><g class="ft5dv1b6b"><path class="k403_5ifs"/><path class="h-c74qyit"/></g>`,
		"fallback": "coolicons:package-plus-corner-duotone",
	});
}

export default Component;

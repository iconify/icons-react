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

.iphg0tpov {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8h11v13H3Zm7.214-5L21 5.157l-2.55 12.748");
}

.j-n41ibta {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 8h11v13H3Z");
}
</style><g class="ft5dv1b6b"><path class="j-n41ibta"/><path class="iphg0tpov"/></g>`,
		"fallback": "coolicons:cards-duotone-sharp",
	});
}

export default Component;

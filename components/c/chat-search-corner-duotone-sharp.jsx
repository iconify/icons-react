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

.gnfykcc-l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.173 17H7l-4 4V3h18v8.471M20 20a2.828 2.828 0 1 1-4-4a2.828 2.828 0 0 1 4 4m0 0l2 2");
}

.u0w2brb5j {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m7 17l-4 4V3h18v8.471h-.977A6.84 6.84 0 0 0 11.239 17Z");
}
</style><g class="ft5dv1b6b"><path class="u0w2brb5j"/><path class="gnfykcc-l"/></g>`,
		"fallback": "coolicons:chat-search-corner-duotone-sharp",
	});
}

export default Component;

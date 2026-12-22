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

.idx_dzroc {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12.355 21H4V10l8-7l8 7v3m-5 4h6");
}

.wsjpsebzz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M20 13h-5a3.998 3.998 0 0 0-2.645 7v1H4V10l8-7l8 7Z");
}
</style><g class="ft5dv1b6b"><path class="wsjpsebzz"/><path class="idx_dzroc"/></g>`,
		"fallback": "coolicons:house-minus-corner-duotone-sharp",
	});
}

export default Component;

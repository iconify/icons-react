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

.jp72hkv5d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 21V6l6-3v15ZM21 3v6.675h-.987a7 7 0 0 0-4.054-.604H15V6Zm-4 18c-1.579-1.055-2.998-3.044-3-5a3 3 0 1 1 6 0c-.002 1.956-1.421 3.945-3 5");
}

.x_d05yf9r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m15 6l6-3v6.675M9 3l6 3M9 18l-6 3V6l6-3m6 3v3.071M9 3v15m8 3c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}
</style><g class="ft5dv1b6b"><path class="jp72hkv5d"/><path class="x_d05yf9r"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-duotone-sharp",
	});
}

export default Component;

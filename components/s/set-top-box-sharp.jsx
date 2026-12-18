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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.nvdd_acxm {
  fill: currentColor;
  d: path("M17 10C17.5523 10 18 10.4477 18 11C18 11.5523 17.5523 12 17 12C16.4477 12 16 11.5523 16 11C16 10.4477 16.4477 10 17 10Z");
  stroke: none;
}

.tnj4krb5j {
  d: path("M2 6L22 6L22 16L2 16L2 6ZM6 16V19M18 16V19M5 11H12");
}
</style><g class="gp_8x1bzb"><path class="tnj4krb5j"/><path class="nvdd_acxm"/></g>`,
		"fallback": "keyline-icons:set-top-box-sharp",
	});
}

export default Component;

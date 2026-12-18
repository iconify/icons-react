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

.t3bgmhbny {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5L22 5C22.5523 5 23 5.4477 23 6L23 16C23 16.5523 22.5523 17 22 17L2 17C1.4477 17 1 16.5523 1 16L1 6C1 5.4477 1.4477 5 2 5Z");
  stroke: none;
}

.tnj4krb5j {
  d: path("M2 6L22 6L22 16L2 16L2 6ZM6 16V19M18 16V19M5 11H12");
}
</style><g class="gp_8x1bzb"><path class="t3bgmhbny"/><path class="tnj4krb5j"/><path class="nvdd_acxm"/></g>`,
		"fallback": "keyline-icons:set-top-box-sharp-two-tone",
	});
}

export default Component;

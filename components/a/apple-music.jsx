import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c7gt892vw {
  cx: 12.255px;
  cy: 38.681px;
  r: 4.82px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.fv6ilfyar {
  cx: 35.715px;
  cy: 32.211px;
  r: 4.82px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ncx-h5bps {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.065 19.57a2.16 2.16 0 0 1 1.75-2.13l19.17-3.75a2.16 2.16 0 0 1 2.58 2.12m-.03-2.159v18.56m-23.47-13.96v20.43");
}

.wvd-isb7q {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.065 18.25v-7.83a2.16 2.16 0 0 1 1.75-2.13l19.17-3.75a2.16 2.16 0 0 1 2.58 2.13v7");
}
</style><path class="wvd-isb7q"/><path class="ncx-h5bps"/><circle class="c7gt892vw"/><circle class="fv6ilfyar"/>`,
		"fallback": "arcticons:apple-music",
	});
}

export default Component;

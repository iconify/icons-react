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
		"content": `<style>.aub465sso {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M10.723 42.5V27.13c0-2.216 1.784-4 4-4h18.554c2.216 0 4 1.784 4 4V42.5");
}

.lnlhb3nwz {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.193 23.432v-1.176c0-1.662 1.338-3 3-3h15.614c1.662 0 3 1.338 3 3v1.176m-19.2 7.445h16.561m-16.561 4.73h10.225");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}
</style><path class="wxkc7kbcl"/><path class="lnlhb3nwz"/><path class="aub465sso"/>`,
		"fallback": "arcticons:tieba-lite",
	});
}

export default Component;

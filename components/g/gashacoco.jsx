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
		"content": `<style>.ey8t62blg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 4.5c-7.732 0-14 6.268-14 14c0 5.41 3.127 9.085 5.826 11.633c2.7 2.548 4.8 4.373 5.276 6.145c.793 2.966 5.003 2.966 5.797 0c.474-1.772 2.576-3.597 5.275-6.145S38 23.911 38 18.5c0-7.732-6.268-14-14-14");
}

.fax6t_b5r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.314 16.797C29.423 18.521 26.774 19.5 24 19.5c-2.766 0-5.41-.974-7.3-2.691");
}

.h_mwpktme {
  cx: 24px;
  cy: 42.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 7px;
  ry: 1px;
}

.mkk5z_bgw {
  cx: 24px;
  cy: 18.5px;
  r: 7.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><path class="ey8t62blg"/><circle class="mkk5z_bgw"/><path class="fax6t_b5r"/><ellipse class="h_mwpktme"/>`,
		"fallback": "arcticons:gashacoco",
	});
}

export default Component;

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
		"content": `<style>.bxkf_ab4f {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.847 3.983l11.248 12.618c1.077 1.209.675 2.398.071 3.8L29.22 43.5c-.419.973-1.59 1.506-2.311.77l-3.513-3.584c-.767-.783-.718-2.131-.645-3.225l2.144-32.03c.117-1.755 1.767-2.777 2.952-1.448");
}

.t9qzyi43u {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m3.983 27.847l12.618 11.248c1.209 1.077 2.398.675 3.8.071L43.5 29.22c.973-.419 1.506-1.59.77-2.311l-3.584-3.513c-.783-.767-2.131-.718-3.225-.645L5.43 24.895c-1.755.117-2.777 1.767-1.448 2.952M24.07 24.07l9.448 9.448");
}
</style><path class="bxkf_ab4f"/><path class="t9qzyi43u"/>`,
		"fallback": "arcticons:netease-uu-remote",
	});
}

export default Component;

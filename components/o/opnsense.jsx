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
		"content": `<style>.dbr3jll6v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35 35v7.5H15.5l-10-10V13H13v22z");
}

.xow6sdb9f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13 13V5.5h19.5l10 10V35H35V13z");
}
</style><path class="xow6sdb9f"/><path class="dbr3jll6v"/>`,
		"fallback": "arcticons:opnsense",
	});
}

export default Component;

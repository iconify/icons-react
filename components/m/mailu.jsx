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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ux-054bgi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11 32.041v-14h21v14h8v-7m-29-7l10.5 10.5m10.5-10.5l-10.5 10.5");
}
</style><circle class="cpk0fnbgt"/><path class="ux-054bgi"/>`,
		"fallback": "arcticons:mailu",
	});
}

export default Component;

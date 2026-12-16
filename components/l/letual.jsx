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
		"content": `<style>.jiryblgir {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.5 26.915s-6.163.66-9.25.66s-6.163-.66-9.25-.66s-6.163.66-9.25.66s-9.25-.66-9.25-.66m37-6.618s-6.163.661-9.25.661s-6.163-.66-9.25-.66s-6.163.66-9.25.66s-9.25-.66-9.25-.66");
}

.wxkc7kbcl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 5.5h29c2.216 0 4 1.784 4 4v29c0 2.216-1.784 4-4 4h-29c-2.216 0-4-1.784-4-4v-29c0-2.216 1.784-4 4-4");
}
</style><path class="wxkc7kbcl"/><path class="jiryblgir"/>`,
		"fallback": "arcticons:letual",
	});
}

export default Component;

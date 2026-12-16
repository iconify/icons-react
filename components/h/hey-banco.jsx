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
		"content": `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.pp6lt2bir {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.5 20.132v4.817a2.919 2.919 0 0 1-5.838 0v-4.817M12.5 16.192v11.676m0-4.817a2.919 2.919 0 0 1 5.838 0v4.817m8.198-1.473a2.919 2.919 0 0 1-5.455-1.446V23.05a2.919 2.919 0 0 1 5.838 0V24h-5.838");
}

.u8-eniw-j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.5 24.949v3.94a2.92 2.92 0 0 1-2.919 2.92a2.9 2.9 0 0 1-2.064-.856");
}
</style><path class="u8-eniw-j"/><path class="pp6lt2bir"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:hey-banco",
	});
}

export default Component;

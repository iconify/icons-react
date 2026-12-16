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

.r0p5r3ekx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.122 31.167h4.437a1.312 1.312 0 0 0 1.102-2.024l-8.998-13.936a.79.79 0 0 0-1.326 0L14.34 29.143a1.312 1.312 0 0 0 1.102 2.024h4.437");
}
</style><circle class="cpk0fnbgt"/><path class="r0p5r3ekx"/>`,
		"fallback": "arcticons:adclose",
	});
}

export default Component;

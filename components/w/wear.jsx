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

.qq6cn94je {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.263 35.395v-9.412h3.081c1.742 0 3.154 1.415 3.154 3.161s-1.412 3.161-3.154 3.161h-3.081m3.081 0l3.081 3.088M22.914 12.5l-2.353 9.412l-2.353-9.412l-2.353 9.412l-2.353-9.412m14.761 4.706h3.068m1.638 4.706h-4.706V12.5h4.706M20.293 32.382h-4.17M15.09 35.5l3.118-9.412l3.118 9.412");
}
</style><rect class="j3s9ivbxi"/><rect class="j3s9ivbxi"/><path class="qq6cn94je"/>`,
		"fallback": "arcticons:wear",
	});
}

export default Component;

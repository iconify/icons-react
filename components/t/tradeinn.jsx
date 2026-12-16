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

.noy19ob1s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M13.73 18.411L12.5 29.589m3.628 0l1.23-11.178l6.175 11.178l1.23-11.178m2.102 11.178l1.23-11.178l6.175 11.178l1.23-11.178");
}
</style><path class="noy19ob1s"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:tradeinn",
	});
}

export default Component;

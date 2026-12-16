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

.jos2nqbjv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.852 26.123c.857-2.736-.745-4.956-3.58-4.959c-2.833-.003-5.826 2.213-6.683 4.949l-1.01 3.22c-.857 2.736.746 4.956 3.58 4.96c2.834.002 5.826-2.214 6.684-4.95m-1.553 4.954l6.21-19.816m-21 6.118v-6.896h6.896z");
}
</style><path class="jos2nqbjv"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:digitec",
	});
}

export default Component;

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

.zn4grcczh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 34.5h6m19 0h4m-15.5 0h4m-14.5 0V14.182M15 13.5L9.5 15M25 34.5c-1.081-.624-1-2-1-2m12.5 2c-1.081-.624-1-2-1-2m-11.5 0V20.6m11.5 11.9V20.6m-11.5 0c3-5.199 11.5-9.995 11.5 0m-23 0c3-5.199 11.5-9.995 11.5 0");
}
</style><path class="zn4grcczh"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:miniflux",
	});
}

export default Component;

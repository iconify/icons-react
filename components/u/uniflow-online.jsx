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
		"content": `<style>.h-kyzsbrw {
  width: 22px;
  height: 22px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.v_7ku9rdh {
  width: 22px;
  height: 22px;
  x: 9.5px;
  y: 20.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.yah4o-bbm {
  width: 22px;
  height: 22px;
  x: 20.5px;
  y: 13.046px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}
</style><rect class="h-kyzsbrw"/><rect class="yah4o-bbm"/><rect class="v_7ku9rdh"/>`,
		"fallback": "arcticons:uniflow-online",
	});
}

export default Component;

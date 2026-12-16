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
		"content": `<style>.aq6rw10sa {
  width: 10px;
  height: 10px;
  x: 32.5px;
  y: 32.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.g97uvxysh {
  width: 23.5px;
  height: 10px;
  x: 5.5px;
  y: 32.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.mrv-8vbps {
  width: 23.5px;
  height: 10px;
  x: 19px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.p-u1l0bsy {
  width: 10px;
  height: 10px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}

.pdde9ac-o {
  width: 37px;
  height: 10px;
  x: 5.5px;
  y: 19px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2px;
  ry: 2px;
}
</style><rect class="p-u1l0bsy"/><rect class="mrv-8vbps"/><rect class="aq6rw10sa"/><rect class="g97uvxysh"/><rect class="pdde9ac-o"/>`,
		"fallback": "arcticons:baserow",
	});
}

export default Component;

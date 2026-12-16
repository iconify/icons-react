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

.x2usvzbdx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m22.613 16.367l-5.057 15.266L12.5 16.367M25.69 29.96c.935 1.219 2.11 1.673 3.742 1.673h2.26a3.81 3.81 0 0 0 3.808-3.808v-.017A3.81 3.81 0 0 0 31.692 24h-2.493a3.81 3.81 0 0 1-3.812-3.812a3.82 3.82 0 0 1 3.82-3.82h2.248c1.633 0 2.807.453 3.743 1.672");
}
</style><path class="x2usvzbdx"/><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:versus",
	});
}

export default Component;

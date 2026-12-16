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

.vrjyuqflq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m5.5 19.478l2.98-5.447q.926-1.542 1.85 0L16.807 24q.615 1.028 1.85 1.028h4.11q1.235 0 1.85 1.336l.617 5.447q.72 1.85 1.748 0l5.447-13.361q.925-1.747 1.85 0L42.5 34.689");
}
</style><rect class="j3s9ivbxi"/><path class="vrjyuqflq"/>`,
		"fallback": "arcticons:pensum",
	});
}

export default Component;

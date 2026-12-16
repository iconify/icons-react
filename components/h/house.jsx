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

.pswthyz0h {
  width: 4.126px;
  height: 6.228px;
  x: 15.845px;
  y: 20.886px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 2.063px;
  ry: 2.063px;
}

.ty9ju5bmj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.5 20.886v6.228m4.126-6.228v6.228M9.5 23.988h4.126m15.032 2.444c.382.497.861.682 1.527.682h.922c.858 0 1.554-.696 1.554-1.554v-.006c0-.858-.696-1.554-1.554-1.554H30.09a1.555 1.555 0 0 1-1.555-1.555c0-.861.698-1.559 1.559-1.559h.917c.666 0 1.145.185 1.527.683m-10.348-.683v4.165a2.063 2.063 0 0 0 4.126 0v-4.165M35.386 24h2.03m1.084 3.114h-3.114v-6.228H38.5");
}
</style><rect class="j3s9ivbxi"/><path class="ty9ju5bmj"/><rect class="pswthyz0h"/>`,
		"fallback": "arcticons:house",
	});
}

export default Component;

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
		"content": `<style>.cdor9mnas {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 22.988a8.46 8.46 0 0 1 5.604.563l1.334.625a4 4 0 0 0 5.319-1.927l.2-.429a7.5 7.5 0 1 1 3.613 9.972l-.428-.2a4 4 0 0 0-5.319 1.927l-.625 1.334a8.5 8.5 0 0 1-9.561 4.692");
}

.dpam99hzl {
  cx: 24.5px;
  cy: 25.75px;
  r: 0.75px;
  fill: currentColor;
}

.j3s9ivbxi {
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

.kt_2kp3hq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.875 28.132a2.75 2.75 0 0 1-3.757-1.007m-5.962 5.337a2.75 2.75 0 0 1-3.368 1.945");
}

.li7f1tb3j {
  cx: 9.557px;
  cy: 32.226px;
  r: 0.75px;
  fill: currentColor;
}

.pbubheb2o {
  cx: 12.883px;
  cy: 30.305px;
  r: 0.75px;
  fill: currentColor;
}

.qz35dzwqr {
  cx: 20.852px;
  cy: 24.617px;
  r: 0.75px;
  fill: currentColor;
}
</style><rect class="j3s9ivbxi"/><path class="kt_2kp3hq"/><circle class="qz35dzwqr"/><circle class="pbubheb2o"/><circle class="li7f1tb3j"/><circle class="dpam99hzl"/><path class="cdor9mnas"/>`,
		"fallback": "arcticons:iticket",
	});
}

export default Component;

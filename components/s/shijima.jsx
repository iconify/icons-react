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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.h9q_zwbij {
  cx: 35.057px;
  cy: 32.078px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.22px;
  ry: 4.079px;
}

.ii-omexch {
  cx: 10.894px;
  cy: 32.078px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.22px;
  ry: 4.079px;
}

.qnajt0b5h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M2.72 27.05C7.64 20.7 15.34 16.62 24 16.62s16.36 4.08 21.28 10.43");
}
</style><path class="qnajt0b5h"/><circle class="cpk0fnbgt"/><ellipse class="ii-omexch"/><ellipse class="h9q_zwbij"/>`,
		"fallback": "arcticons:shijima",
	});
}

export default Component;

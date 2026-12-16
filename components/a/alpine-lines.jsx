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
		"content": `<style>.b_r_w6b_q {
  cx: 9.27px;
  cy: 37.954px;
  r: 3.77px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.b5m_1gbht {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M26.84 11.638c1.414 1.762 2.925 4.5 4.636 8.212M9.35 34.159c4.44-11.878 7.635-19.503 10.5-22.887");
}

.j95juxy2x {
  cx: 38.73px;
  cy: 37.954px;
  r: 3.77px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.oqsuu31ww {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.197 35.576c14.198-6.21 13.855-13.363 17.708-13.306c1.344.019 2.526-.285 7.588 12.129");
}

.z0oh4gbcg {
  cx: 23.423px;
  cy: 10.046px;
  r: 3.77px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="j95juxy2x"/><circle class="b_r_w6b_q"/><path class="b5m_1gbht"/><circle class="z0oh4gbcg"/><circle class="z0oh4gbcg"/><path class="oqsuu31ww"/>`,
		"fallback": "arcticons:alpine-lines",
	});
}

export default Component;

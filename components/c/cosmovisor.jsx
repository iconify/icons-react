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
		"content": `<style>.hezivw39k {
  cx: 22.612px;
  cy: 26.678px;
  r: 5.22px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.je9iu5bvr {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.002 22.157q-1.627 6.788 5.22 9.042m14.205-15.537c-.227 2.75.877 4.636 3.278 5.678");
}

.kdtjx1blp {
  cx: 38.742px;
  cy: 10.574px;
  r: 0.75px;
  fill: currentColor;
}

.qliyt_b0t {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.485 24.014c-2.211 4.073-7.54 8.338-14.046 11.24c-10.252 4.575-20.277 4.443-22.39-.293c-2.113-4.737 4.484-12.285 14.736-16.86c6.555-2.924 13.337-4.034 17.842-2.92");
}

.rvtjovh7g {
  cx: 41.067px;
  cy: 18.501px;
  r: 3.278px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ylld0nd8q {
  cx: 6.486px;
  cy: 9.209px;
  r: 0.75px;
  fill: currentColor;
}

.zhvby65-f {
  cx: 41.396px;
  cy: 38.791px;
  r: 0.75px;
  fill: currentColor;
}
</style><circle class="hezivw39k"/><circle class="rvtjovh7g"/><path class="qliyt_b0t"/><path class="je9iu5bvr"/><circle class="ylld0nd8q"/><circle class="kdtjx1blp"/><circle class="zhvby65-f"/>`,
		"fallback": "arcticons:cosmovisor",
	});
}

export default Component;

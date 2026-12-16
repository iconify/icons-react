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
		"content": `<style>.f9-zpvw-c {
  cx: 28.256px;
  cy: 39.177px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.482px;
  ry: 1.111px;
}

.iftorr-1d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m28.24 38.037l-.548-1.23m1.891-1.088s-.75-1.592-.503-2.234a.72.72 0 0 1 1.338.06a.72.72 0 0 1 1.034.85c-.247.643-1.869 1.324-1.869 1.324m.835-2.174l.303-.79m-3.998-19.561s-1.964.833-2.286 1.673a.9.9 0 0 0 1.262.995a.9.9 0 0 0 1.603.105c.322-.84-.58-2.773-.58-2.773m-1.024 2.667l-.342.89m-.808 18.055s-.901-1.933-.579-2.773a.9.9 0 0 1 1.604.105a.9.9 0 0 1 1.262.995c-.323.84-2.287 1.673-2.287 1.673m1.025-2.667l.34-.89m-6.349-7.085l12.143-.328M30.34 13.222l-1.441 3.755a2.54 2.54 0 0 0 4.742 1.82m-12.673 1.711l7.46-2.011m-7.497 16.281l1.442-3.754a2.54 2.54 0 0 0-4.743-1.821m12.674-1.711l-7.461 2.011");
}

.iy55igbsx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m8.93 15.523l.54-3.641l1.754 3.237m-2.113-.702l1.564-.276m.137 5.349s-1.67-.941-1.836-1.88a.825.825 0 0 1 1.377-.725a.825.825 0 0 1 1.542.211c.165.939-1.083 2.395-1.083 2.395Zm5.891-.57c-.646-.37-1.122 0-1.493.635c-.794-1.059-2.328-1.217-3.175-.106s-.37 3.016.9 4.392l1.249 1.64");
}

.q7l6n2bqe {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m23.031 9.963l.548 1.23m-1.891 1.088s-1.622.681-1.869 1.324a.72.72 0 0 0 1.034.85a.72.72 0 0 0 1.338.06c.246-.642-.503-2.234-.503-2.234m-.835 2.174l-.303.79");
}

.qrp6adbvi {
  width: 23.497px;
  height: 11.219px;
  x: 13.887px;
  y: 18.39px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 0.635px;
  ry: 0.635px;
}

.r19r_n9qc {
  width: 33.022px;
  height: 20.321px;
  x: 9.124px;
  y: 13.839px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.905px;
  ry: 1.905px;
}

.wbe2qi5xv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.99 7.743L9.092 9.838a1.905 1.905 0 0 0-1.546 2.207v.006l3.705 21.051");
}

.xs-re9b0s {
  cx: 23.015px;
  cy: 8.823px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.482px;
  ry: 1.111px;
}
</style><path class="wbe2qi5xv"/><path class="iy55igbsx"/><rect transform="rotate(-69 25.636 24)" class="r19r_n9qc"/><rect transform="rotate(-69 25.636 24)" class="qrp6adbvi"/><ellipse transform="rotate(-69 23.015 8.823)" class="xs-re9b0s"/><path class="q7l6n2bqe"/><ellipse transform="rotate(-69 28.256 39.177)" class="f9-zpvw-c"/><path class="iftorr-1d"/>`,
		"fallback": "arcticons:hearts",
	});
}

export default Component;

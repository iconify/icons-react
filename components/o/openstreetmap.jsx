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
		"content": `<style>.b53m0ub3e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m22.394 31.34l-10.41 10.41c-.627-.346-.918-.473-1.464-1.019c-.544-.545-.672-.836-1.018-1.464l10.41-10.41c.798.59 1.91 1.638 2.481 2.481z");
}

.c8dq1jbyb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.744 27.51c.273.272.486.578.65.9l-2.352 2.457a3.47 3.47 0 0 1-1.551-1.551l2.352-2.456c.333.167.637.386.901.65");
}

.ko1lu2bfv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.494 6.606s1.182 2.048 1.851 4.372c.67 2.324.985 4.017.985 4.017s-.866 2.01-1.3 3.9a103 103 0 0 1-.906 3.623s.906 2.521 1.457 4.726c.552 2.206.591 3.82.591 3.82s-.63 1.615-1.182 3.82s-.788 4.845-.788 4.845s1.457-.315 4.49.197s5.081.945 5.081.945s2.01-.433 3.781-.984c1.772-.552 2.56-1.024 2.56-1.024s.867.079 3.545.985c2.678.905 4.608 1.338 4.608 1.338l4.096-.905c2.048-.473 4.175-1.26 4.175-1.26s-.118-.788.67-3.86s1.379-4.411 1.379-4.411s-.079-.71-.59-3.112c-.513-2.403-1.576-4.687-1.576-4.687s.276-1.654 1.063-3.742l1.615-4.214s-.748-2.403-1.182-4.687s-1.3-4.057-1.3-4.057s-3.82 1.418-5.002 1.654s-3.308.827-3.308.827s-1.536-.67-3.466-1.34s-4.687-.866-4.687-.866s-.512.552-3.466 1.26s-4.332.906-4.332.906s-2.915-1.418-4.963-1.812s-3.78-.315-3.899-.276z");
}

.pthxpfrxw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.454 25.06a11.4 11.4 0 0 0 2.016 2.722a11.4 11.4 0 0 0 2.723 2.016");
}

.ufav9_bel {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.784 27.47c-4.282-4.283-4.282-11.22 0-15.51c4.282-4.283 11.22-4.283 15.51 0c4.282 4.281 4.282 11.22 0 15.51s-11.22 4.281-15.51 0");
}
</style><path class="ko1lu2bfv"/><path class="ufav9_bel"/><path class="pthxpfrxw"/><path class="c8dq1jbyb"/><path class="b53m0ub3e"/>`,
		"fallback": "arcticons:openstreetmap",
	});
}

export default Component;

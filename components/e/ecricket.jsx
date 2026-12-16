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
		"content": `<style>.brcbc_b1p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m20.404 21.039l.527-1.788l1.134-1.838");
}

.cujy0uc-b {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.423 18.478q0 .587-.586.87l-4.124-.107c1.153-3.49-3.43-4.535-3.489-1.163c.059 1.27.254 1.27.645 1.661c-1.163.772-1.163 4.261 0 5.424q-2.326 2.325-3.489 4.652c-2.326 1.74-5.228 4.065-5.815 5.805q-.576 1.75 1.75.586q4.065-2.13 5.61-4.847c1.357-.381 2.52-.968 3.683-2.13q1.74 1.162 3.49 1.749l-1.75 1.74c-.577 0-1.74.576-.577 1.739l2.326 2.326q1.164-1.164 0-2.903c2.903-1.163 4.066-2.326 3.48-4.065L24 30.978l-3.49-4.076q0-1.163-.576-1.163l-.586-1.348c.293-1.554.39-1.945 0-3.294h1.163q.39-.195.586-.586l1.74-2.326");
}

.ijq96n_zq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.674 36.206l9.304-1.75l3.479-5.804h-1.163l1.75-4.075l4.641-2.316l2.912-4.652l-24.412-5.815L25.163 2.5M15.87 43.76l5.032-6.977");
}

.o1g-4lb7r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.098 20.511h2.032c.87-.283 1.163-.87 1.163-1.446c.87-.294 1.163-2.043-.293-2.043c-.293-.576-.87-.87-1.163-.576l-5.815-5.229q-.82.166-1.153.772c1.153 2.326 3.48 3.49 5.805 5.033l2.62 2.043");
}

.ppsymcsee {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24 2.5c11.874 0 21.5 9.626 21.5 21.5S35.874 45.5 24 45.5S2.5 35.874 2.5 24S12.126 2.5 24 2.5");
}

.qx_umjhwz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m21.098 14.706l18.587 4.066l-2.902 4.065v-1.163l-8.131-.577l-1.163 2.326h6.391l-1.75 3.48h-6.39L24 29.815h8.13l-2.315 3.479l-5.043 1.163v-.772h-3.098");
}
</style><path class="ppsymcsee"/><path class="cujy0uc-b"/><path class="o1g-4lb7r"/><path class="ijq96n_zq"/><path class="brcbc_b1p"/><path class="qx_umjhwz"/>`,
		"fallback": "arcticons:ecricket",
	});
}

export default Component;

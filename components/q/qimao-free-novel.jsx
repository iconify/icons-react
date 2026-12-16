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
		"content": `<style>.i109bq8rf {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.678 11.27a1.245 3.475 3.285 0 1 .108 1.895a1.245 3.475 3.285 0 1-1.42 3.47a1.245 3.475 3.285 0 1-1.074-3.47a1.245 3.475 3.285 0 1 .462-2.39m11.269 4.775c-.203-3.745 4.494-5.062 6.908-4.832c.904.086 1.29.397 1.549 1.292c.52 1.802.17 4.844-1.792 5.698c-2.233.972-6.531.3-6.665-2.158");
}

.lhbjhz8ze {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.574 7.725v12.46h16.518c-8.31 4.884-11.188 12.914-10.95 20.09h14.3c-.048-9.494 4.046-16.32 10.984-20.09V7.724Z");
}

.nnjla4b9s {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.648 15.322c1.251-2.865 3.858-5.897 7.592-7.445m23.112 7.445c-1.251-2.865-3.858-5.897-7.592-7.445");
}

.t1sx5r16i {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.978 15.55c.203-3.745-4.494-5.062-6.908-4.832c-.904.086-1.29.397-1.549 1.292c-.52 1.802-.17 4.844 1.792 5.698c2.233.972 6.531.3 6.665-2.158");
}

.wx6r0kbzg {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.323 11.27a3.475 1.245 86.715 0 0-.108 1.895a3.475 1.245 86.715 0 0 1.42 3.47a3.475 1.245 86.715 0 0 1.074-3.47a3.475 1.245 86.715 0 0-.462-2.39M3.788 21.664c1.192-.693 3.221-1.3 4.783-1.76m-4.889-2.546c1.275-.003 3.386.12 4.737.547m35.793 3.759c-1.192-.693-3.221-1.3-4.783-1.76m4.889-2.546c-1.275-.003-3.386.12-4.737.547");
}
</style><path class="lhbjhz8ze"/><path class="nnjla4b9s"/><path class="t1sx5r16i"/><path class="i109bq8rf"/><path class="wx6r0kbzg"/>`,
		"fallback": "arcticons:qimao-free-novel",
	});
}

export default Component;

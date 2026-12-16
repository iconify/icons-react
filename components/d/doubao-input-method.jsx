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
		"content": `<style>.rmk-c-8vb {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.999 3.994A20.293 20.006 0 0 0 3.707 24a20.293 20.006 0 0 0 2.885 10.28a79 79 0 0 0-.688 5.268c-.117 1.183.601 1.758 1.578 1.7a67 67 0 0 0 5.338-.552a20.293 20.006 0 0 0 11.179 3.31A20.293 20.006 0 0 0 44.293 24A20.293 20.006 0 0 0 24 3.994m.499 13.449v15.061m-11.984-9.342v4.86m5.992-6.327v8.883m11.983-9.914v8.712m5.992-7.566v5.297");
}
</style><path class="rmk-c-8vb"/>`,
		"fallback": "arcticons:doubao-input-method",
	});
}

export default Component;

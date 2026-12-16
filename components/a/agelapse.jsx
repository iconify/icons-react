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
		"content": `<style>.y3ureoeme {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.667 22.458V14.75l1.541-1.542h3.084l1.541 1.542v7.708m-6.166-4.625h6.166m9.25-4.625h-6.166v9.25h6.166v-4.625H24m12.333-4.625h-6.166v9.25h6.166m-6.166-4.625h5.139M5.5 25.542v9.25h6.167m1.541 0v-7.709l1.542-1.541h3.083l1.542 1.541v7.709m-6.167-4.625h6.167m1.542 4.625v-9.25h6.166v4.625h-6.166m13.875-4.625h-6.167v4.625h6.167v4.625h-6.167m13.875-9.25h-6.167v9.25H42.5m-6.167-4.625h5.14");
}
</style><path class="y3ureoeme"/>`,
		"fallback": "arcticons:agelapse",
	});
}

export default Component;

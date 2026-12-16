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
		"content": `<style>.f_t683bhh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M4.5 25.947q11.702.648 17.553 9.755Q18.798 20.096 4.5 18.15v17.553h39V12.298q-19.5 0-21.447 23.404Q30.5 22.702 43.5 24");
}
</style><path class="f_t683bhh"/>`,
		"fallback": "arcticons:episteme",
	});
}

export default Component;

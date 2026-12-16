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
		"content": `<style>.aei_1bbzu {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m22.419 36.6l3.376-4.13l2.843 2.31l3.11-4.62l2.221 1.687m-22.26-20.495v3.893h13.877v3.732h4.576v-7.625h-9.828V7.293h3.044V5.5h-8.625v1.793h3.044v4.059z");
}

.cojwpkj6h {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.602 42.078c3.19-1.127 5.408-3.97 5.661-7.263c.192-2.491-.525-3.729-4.56-7.864c-1.639-1.68-2.733-2.913-3.1-3.497c-.687-1.09-.599-1.08-1.137-.129c-.305.539-1.246 1.606-3.031 3.44c-4.812 4.94-5.475 6.506-4.286 10.122c1.379 4.19 6.326 6.648 10.453 5.19");
}
</style><path class="cojwpkj6h"/><path class="aei_1bbzu"/>`,
		"fallback": "arcticons:potable",
	});
}

export default Component;

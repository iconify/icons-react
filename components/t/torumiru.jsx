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
		"content": `<style>.l3117md6p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.5 14.5a8 8 0 0 1-8 0a8 8 0 0 1-8 0a8 8 0 0 1-8 0");
}

.okf5pqxku {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M31.5 41.428a8 8 0 0 1-8 0a8 8 0 0 1-8 0a8 8 0 0 1-8 0V14.5l9-9h24l-9 9zl9-9V5.5");
}

.ovnmgdcgz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m32.5 5.5l-9 9v26.928m1-35.928l-9 9v26.928");
}
</style><path class="okf5pqxku"/><path class="l3117md6p"/><path class="ovnmgdcgz"/>`,
		"fallback": "arcticons:torumiru",
	});
}

export default Component;

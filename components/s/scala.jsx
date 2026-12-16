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
		"content": `<style>.ouqsvqsss {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.25 9.499c12 0 23.5-4 23.5-4v9s-11.5 4-23.5 4zm0 12c11.94 0 23.38-4 23.38-4v9s-11.44 4-23.38 4zm0 12c11.88 0 23.5-4 23.5-4v9s-11.62 4.002-23.5 4.002z");
}
</style><path class="ouqsvqsss"/>`,
		"fallback": "arcticons:scala",
	});
}

export default Component;

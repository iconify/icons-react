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
		"content": `<style>.lm7ukk9yz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.005 3.5v41m4.019-38.147v35.294m4.02-30.882v26.47m4.02-21.078v15.686m4.019-12.745v9.804M19.976 6.353v35.294m-4.02-30.882v26.47m-4.02-21.078v15.686M7.917 19.098v9.804");
}
</style><path class="lm7ukk9yz"/>`,
		"fallback": "arcticons:absorb",
	});
}

export default Component;

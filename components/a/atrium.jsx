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
		"content": `<style>.i2evs45rf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M32.78 32.78c-1.241 1.243-16.324 1.243-17.566 0c-1.242-1.241-1.242-16.324 0-17.566s16.325-1.242 17.567 0s1.242 16.325 0 17.567");
}

.sqzh21bys {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.411 40.411c-2.785 2.785-30.037 2.785-32.822 0s-2.785-30.037 0-32.822s30.037-2.785 32.822 0s2.785 30.037 0 32.822");
}
</style><path class="i2evs45rf"/><path class="sqzh21bys"/>`,
		"fallback": "arcticons:atrium",
	});
}

export default Component;

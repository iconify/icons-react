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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.sjy5fxbnt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M14.858 32.165c-3.464 2-6.845-4.13-3.5-6.062zm8.196 2.196c1 1.732-2.464 3.732-3.464 2l-1.75-3.031l3.464-2zm-6.464-3.196l-3.5-6.062c4.763-2.75 8.825-9.714 9.374-11.763c.366-1.366 1.732-1 2.232-.134M16.59 31.165c4.763-2.75 12.825-2.786 14.874-2.237c1.366.366 1.732-1 1.232-1.866l-8-13.856m4.956 3.03a3 3 0 0 1 2.898 5.02m-2.555-8.873a7 7 0 0 1 6.063 10.5");
}
</style><path class="sjy5fxbnt"/><circle class="cpk0fnbgt"/>`,
		"fallback": "arcticons:apprise",
	});
}

export default Component;

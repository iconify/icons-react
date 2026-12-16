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

.fg0h3y7bl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.497 10.676a1.558 1.558 0 0 1 2.738-.01l11.587 20.758c.766 1.371-1.106 3.066-2.419 2.228c-3.355-2.14-7.443-4.244-10.545-4.244c-3.04 0-6.967 2.022-10.22 4.117c-1.314.846-3.224-.856-2.466-2.237z");
}
</style><circle class="cpk0fnbgt"/><path class="fg0h3y7bl"/>`,
		"fallback": "arcticons:byair",
	});
}

export default Component;

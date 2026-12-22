import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.o3b5zz3lb {
  fill: currentColor;
  d: path("M10.576 14.477v.035c-.05.303-.053.612-.009.916l-.036 3.554V19a2.95 2.95 0 0 0 .401 1.5a.998.998 0 0 1-.866 1.5H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l7.097 6.21c.415.364.457.996.094 1.412l-.063.072a.2.2 0 0 0-.028.039a1 1 0 0 1-1.336.374a3 3 0 0 0-1.088-.341a3 3 0 0 0-1.102.082a3 3 0 0 0-1.777 1.306a1 1 0 0 1-.358.341q-.09.049-.177.102a1 1 0 0 1-.5.155a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72m9.278-.28l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-4.571 1.775l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><path class="o3b5zz3lb"/>`,
		"fallback": "coolicons:house-settings-corner-fill-sharp",
	});
}

export default Component;

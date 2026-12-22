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
		"content": `<style>.c9p644_6x {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m15.854 7.197l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-9.311.595q-.023.32.024.639l-.036 3.546V19a2.95 2.95 0 0 0 .401 1.5a.998.998 0 0 1-.866 1.5H3a1 1 0 0 1-1-1c0-1.962.824-3.835 2.27-5.161a6.9 6.9 0 0 1 2.485-1.467a7 7 0 0 1 2.86-.346c.449.038.82.318.928.766m4.74 1.18l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><path class="c9p644_6x"/>`,
		"fallback": "coolicons:user-settings-corner-fill-round",
	});
}

export default Component;

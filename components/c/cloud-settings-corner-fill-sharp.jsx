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
		"content": `<style>.b_oxfnb7d {
  fill: currentColor;
  d: path("M10.576 14.477v.035c-.05.303-.053.612-.009.916l-.036 3.554V19a1 1 0 0 1-1 1H7a6 6 0 0 1-.74-11.955c.746-2.021 2.219-3.718 4.3-4.411a6.1 6.1 0 0 1 5.91 1.16c1.221 1.044 1.984 2.517 2.315 4.075a1 1 0 0 1-1.18 1.187a2.94 2.94 0 0 0-1.784.18a2.94 2.94 0 0 0-1.365 1.165a1 1 0 0 1-.358.341c-.232.129-.39.247-.677.257a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72m9.278-.28l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-4.571 1.775l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><path class="b_oxfnb7d"/>`,
		"fallback": "coolicons:cloud-settings-corner-fill-sharp",
	});
}

export default Component;

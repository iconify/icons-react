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
		"content": `<style>.qxvd8sbzf {
  fill: currentColor;
  d: path("M5 3h14a3 3 0 0 1 3 3v2c0 .631-.196 1.24-.565 1.753a3 3 0 0 1-1.482 1.092c-.272.091-.57.061-.819-.082l-.605-.35a3 3 0 0 0-3.519.336a1 1 0 0 1-.663.251H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3m2 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m12.854 6.197l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-9.278.282v.033c-.05.303-.053.612-.009.916l-.036 3.554V19q0 .381.096.751A1 1 0 0 1 9.658 21H5a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h4.658a1 1 0 0 1 1 1c0 .164-.053.319-.082.479m4.707 1.493l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0");
}
</style><path class="qxvd8sbzf"/>`,
		"fallback": "coolicons:server-settings-corner-fill",
	});
}

export default Component;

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
		"content": `<style>.uhlxqacgt {
  fill: currentColor;
  d: path("M22 4v3H2V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1M2 9h20v1.685a1.002 1.002 0 0 1-1.5.866l-1.97-1.138c-.675-.4-1.48-.52-2.242-.333a3 3 0 0 0-1.832 1.321a1 1 0 0 1-.358.341q-.09.049-.177.102a1 1 0 0 1-.5.155a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72v.035c-.05.303-.053.612-.009.916l-.036 3.554V19q0 .381.096.751A1 1 0 0 1 9.658 21H3a1 1 0 0 1-1-1Zm17.854 5.197l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-4.571 1.775l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><path class="uhlxqacgt"/>`,
		"fallback": "coolicons:window-settings-corner-fill-sharp",
	});
}

export default Component;

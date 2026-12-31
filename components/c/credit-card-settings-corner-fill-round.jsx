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
		"content": `<style>.zldtc_n8x {
  fill: currentColor;
  d: path("M21.901 8H2.099A5.01 5.01 0 0 1 7 4h10a5.01 5.01 0 0 1 4.901 4M2 10h11.738q.001.02.02.024a.946.946 0 0 1 .487 1.585a.025.025 0 0 0-.001.033c-.099.081-.216.134-.323.202a1 1 0 0 1-.5.155a3 3 0 0 0-2.845 2.478v.035c-.05.303-.053.612-.009.916l-.036 3.554V19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5Zm17.854 4.197l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071M7 14a1 1 0 0 0 0 2h.537a1 1 0 0 0 0-2Zm8.283 1.972l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972");
}
</style><path class="zldtc_n8x"/>`,
		"fallback": "coolicons:credit-card-settings-corner-fill-round",
	});
}

export default Component;

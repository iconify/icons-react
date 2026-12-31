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
		"content": `<style>.k0918nb6a {
  fill: currentColor;
  d: path("M10.576 14.477v.035a3 3 0 0 0-.009.917l-.016 1.581a1 1 0 0 1-1 .99H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6.108a1 1 0 0 1-1.501.866l-.97-.561a3 3 0 0 0-2.241-.333a3 3 0 0 0-1.832 1.321a1 1 0 0 1-.358.341q-.09.049-.177.102a1 1 0 0 1-.5.155a3 3 0 0 0-1.885.758a3 3 0 0 0-.96 1.72m9.278-.28l.11-.063a1 1 0 0 1 1 1.732l-.109.063a4.04 4.04 0 0 1 0 2.142l.109.063a1 1 0 0 1-1 1.732l-.11-.063c-.511.52-1.147.89-1.854 1.071V21a1 1 0 0 1-2 0v-.126a3.97 3.97 0 0 1-1.854-1.071l-.11.063a1 1 0 0 1-1-1.732l.109-.063a4.04 4.04 0 0 1 0-2.142l-.109-.063a1 1 0 0 1 1-1.732l.11.063A4 4 0 0 1 16 13.126V13a1 1 0 0 1 2 0v.126c.707.182 1.344.55 1.854 1.071m-4.571 1.775l-.032.056a2.01 2.01 0 0 0 .032 2A2 2 0 1 0 17.001 15h-.002c-.704 0-1.355.368-1.716.972M9 21H6a1 1 0 0 1 0-2h3a1 1 0 0 1 0 2");
}
</style><path class="k0918nb6a"/>`,
		"fallback": "coolicons:monitor-settings-corner-fill-sharp",
	});
}

export default Component;

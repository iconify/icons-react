import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.i9jtty5hj {
  fill: currentColor;
  d: path("M11.75 10c.799 0 1.353.308 1.706.63a2.3 2.3 0 0 1 .465.594l.033.066l.002.006l.002.003l.001.002a.501.501 0 0 1-.868.487l-.047-.083l-.003-.005v-.002l-.004-.008l-.044-.073a1.3 1.3 0 0 0-.213-.248c-.193-.177-.513-.369-1.03-.369c-.99 0-1.75.769-1.75 2c0 .478.189.99.515 1.379c.322.385.753.621 1.235.621c.517 0 .837-.192 1.03-.37a1.3 1.3 0 0 0 .257-.32l.007-.015a.5.5 0 0 1 .915.404L13.5 14.5l.458.2l-.002.004l-.002.006l-.033.066q-.032.061-.09.154a2.3 2.3 0 0 1-.375.44c-.353.322-.907.63-1.706.63c-.833 0-1.527-.414-2.001-.979A3.2 3.2 0 0 1 9 13c0-1.68 1.11-3 2.75-3M4.5 6a.5.5 0 0 1 0 1a2.5 2.5 0 0 0 0 5h1.793l-1.147-1.146a.5.5 0 1 1 .708-.707l2 2a.5.5 0 0 1 0 .707l-2 2a.5.5 0 1 1-.708-.707L6.293 13H4.5a3.5 3.5 0 1 1 0-7m3-6a.5.5 0 0 1 .5.5v3.003A2.5 2.5 0 1 1 9.5 8A2.5 2.5 0 0 1 8 7.496V7.5a.5.5 0 0 1-1 0v-7a.5.5 0 0 1 .5-.5m2 4a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="i9jtty5hj"/>`,
		"fallback": "fluent:text-replace-16-regular",
	});
}

export default Component;

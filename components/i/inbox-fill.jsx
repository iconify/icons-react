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
		"content": `<style>.r7f2otfdl {
  fill: currentColor;
  d: path("m2.051 11.684l2-6C4.539 4.222 5.236 3.001 7 3h10c1.764.001 2.461 1.222 2.949 2.684l1.999 5.999l.001.001A1 1 0 0 1 22 12v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-6a1 1 0 0 1 .051-.316m16-5.368c-.114-.343-.31-.91-.571-1.171C17.352 5.016 17.174 5 17 5H7c-.174 0-.352.016-.48.145c-.261.261-.457.828-.571 1.171L4.387 11H7c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 11.578 15.961 11 17 11h2.613Z");
}
</style><path class="r7f2otfdl"/>`,
		"fallback": "coolicons:inbox-fill",
	});
}

export default Component;

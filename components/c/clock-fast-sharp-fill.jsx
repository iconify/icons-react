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
		"content": `<style>.l923kjbuy {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M1.37 15C1.1873 14.3554 1.062 13.6868 1 13L7.9694 13L7.9694 11L1 11C1.062 10.3132 1.1873 9.6446 1.3701 9L6.9674 9L6.9674 7L2.157 7C3.9815 3.4383 7.6941 1 11.9776 1C18.0651 1 23 5.9249 23 12C23 18.0751 18.0651 23 11.9776 23C7.6941 23 3.9815 20.5617 2.157 17L6.9674 17L6.9674 15L1.37 15ZM12.9796 5L10.9755 5L10.9755 12C10.9755 12.5523 11.4241 13 11.9776 13L17.9898 13L17.9898 11L12.9796 11L12.9796 5Z");
}
</style><path clip-rule="evenodd" class="l923kjbuy"/>`,
		"fallback": "keyline-icons:clock-fast-sharp-fill",
	});
}

export default Component;

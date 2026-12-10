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
		"content": `<style>.j_q4_ebed {
  fill: currentColor;
  d: path("M8.005 15h-.01L8 14.999zm-.29-13.91c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5V8c0 5.058-5.61 6.9-5.854 6.98C8.097 15 8.048 15 8 15s-.097 0-.146-.019C7.611 14.9 2 13.058 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06m2.639 4.556a.5.5 0 0 0-.708 0L8 7.293L6.354 5.646a.5.5 0 0 0-.708.708L7.293 8L5.646 9.646a.5.5 0 0 0 .708.707L8 8.708l1.646 1.646a.5.5 0 1 0 .707-.707L8.708 8l1.646-1.646a.5.5 0 0 0 0-.708");
}
</style><path class="j_q4_ebed"/>`,
		"fallback": "fluent:shield-dismiss-16-filled",
	});
}

export default Component;

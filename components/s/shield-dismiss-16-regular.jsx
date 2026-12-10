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
		"content": `<style>.rpr_ri0ts {
  fill: currentColor;
  d: path("M8.005 15h-.01L8 14.999zm-.29-13.91c.17-.12.4-.12.57 0c2.366 1.656 5.24 2.058 5.284 2.06c.25.03.431.25.431.5V8c0 5.058-5.611 6.9-5.854 6.98C8.097 15 8.048 15 8 15s-.097 0-.146-.019C7.611 14.9 2 13.058 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06m.29 1.01C6.043 3.38 3.902 3.9 3 4.07V8c0 3.9 4.153 5.65 5.004 5.97c.85-.32 5.004-2.07 5.004-5.97V4.07c-.901-.17-3.043-.69-5.004-1.97m1.641 3.546a.5.5 0 0 1 .707.708L8.708 8l1.646 1.646a.5.5 0 1 1-.707.707L8 8.708l-1.646 1.646a.5.5 0 1 1-.708-.707L7.293 8L5.646 6.354a.5.5 0 0 1 .708-.708L8 7.293z");
}
</style><path class="rpr_ri0ts"/>`,
		"fallback": "fluent:shield-dismiss-16-regular",
	});
}

export default Component;

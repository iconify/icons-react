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
		"content": `<style>.pwgyasbmo {
  fill: currentColor;
  d: path("M8.005 15h-.01L8 14.999zm-.29-13.91c.17-.12.4-.12.57 0c2.366 1.656 5.24 2.058 5.284 2.06c.25.03.431.25.431.5V8c0 5.058-5.611 6.9-5.854 6.98C8.097 15 8.048 15 8 15s-.097 0-.146-.019C7.611 14.9 2 13.058 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06m.29 1.01C6.043 3.38 3.902 3.9 3 4.07V8c0 3.9 4.153 5.65 5.004 5.97c.85-.32 5.004-2.07 5.004-5.97V4.07c-.901-.17-3.043-.69-5.004-1.97M8 10a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5m0-5.5a.5.5 0 0 1 .492.41L8.5 5v3.5a.5.5 0 0 1-.992.09L7.5 8.5V5a.5.5 0 0 1 .5-.5");
}
</style><path class="pwgyasbmo"/>`,
		"fallback": "fluent:shield-error-16-regular",
	});
}

export default Component;

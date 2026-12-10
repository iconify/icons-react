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
		"content": `<style>.ro_-bfboj {
  fill: currentColor;
  d: path("M8.005 15h-.01L8 14.999zm-.29-13.91c.17-.12.4-.12.57 0c2.366 1.655 5.24 2.058 5.284 2.06c.25.03.431.25.431.5V8c0 5.058-5.61 6.9-5.854 6.98C8.097 15 8.048 15 8 15s-.097 0-.146-.019C7.611 14.9 2 13.058 2 8V3.65c0-.25.19-.46.43-.5c.045-.002 2.929-.414 5.285-2.06M8 10.5A.75.75 0 1 0 8 12a.75.75 0 0 0 0-1.5M8 4a2 2 0 0 0-2 2a.5.5 0 1 0 1 0a1 1 0 0 1 2 0c0 .255-.063.4-.144.515c-.103.148-.23.25-.453.464a2.8 2.8 0 0 0-.62.826c-.178.375-.283.84-.283 1.445a.5.5 0 0 0 1 0c0-.489.083-.8.186-1.017c.102-.216.24-.37.41-.534c.153-.147.401-.357.579-.61c.2-.286.325-.631.325-1.089a2 2 0 0 0-2-2");
}
</style><path class="ro_-bfboj"/>`,
		"fallback": "fluent:shield-question-16-filled",
	});
}

export default Component;

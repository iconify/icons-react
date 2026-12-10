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
		"content": `<style>.rjhl67h6l {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11M8.129 3a2.25 2.25 0 0 1 1.59.66l1.842 1.84h5.189A3.25 3.25 0 0 1 20 8.75a.8.8 0 0 1-.043.252c2.276.141 3.691 2.545 2.741 4.597a6.5 6.5 0 0 0-1.206-1.227c.07-.96-.68-1.876-1.747-1.876H8.72a2.25 2.25 0 0 0-1.948 1.125l-3.032 5.25c-.673 1.166.169 2.624 1.516 2.624h6.059c.172.534.411 1.037.707 1.5h-.935L11 21H5.25A3.25 3.25 0 0 1 2 17.788V6.25A3.25 3.25 0 0 1 5.25 3zm10.225 11.647a.5.5 0 1 0-.707.707L19.293 17H14.5a.5.5 0 0 0 0 1h4.793l-1.646 1.646a.5.5 0 1 0 .707.707l2.5-2.5a.5.5 0 0 0 0-.707zM5.25 4.5A1.75 1.75 0 0 0 3.5 6.25v8.034l1.97-3.413a3.75 3.75 0 0 1 3.25-1.875h9.822a.8.8 0 0 1-.041-.246A1.75 1.75 0 0 0 16.75 7h-5.5a.75.75 0 0 1-.53-.22L8.66 4.72a.75.75 0 0 0-.531-.22z");
}
</style><path class="rjhl67h6l"/>`,
		"fallback": "fluent:folder-open-arrow-right-24-regular",
	});
}

export default Component;

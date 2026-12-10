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
		"content": `<style>.k4wjpu2qd {
  fill: currentColor;
  d: path("M20 19a1 1 0 1 1 0 2H4a1 1 0 0 1 0-2zM8.5 3.5a1 1 0 0 1 .925.621l4.5 11a1 1 0 0 1-1.851.758L10.896 13H6.103l-1.178 2.879a1 1 0 0 1-1.851-.758l4.5-11l.067-.135c.179-.298.504-.486.859-.486M20 14a1 1 0 1 1 0 2h-3a1 1 0 0 1 0-2zM6.922 11h3.156L8.5 7.142zM20 9a1 1 0 1 1 0 2h-3a1 1 0 0 1 0-2zm0-5a1 1 0 1 1 0 2h-3a1 1 0 0 1 0-2z");
}
</style><path class="k4wjpu2qd"/>`,
		"fallback": "fluent:text-drop-cap-24-filled",
	});
}

export default Component;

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
		"content": `<style>.jcs_5zlad {
  fill: currentColor;
  d: path("M4.5 7a.5.5 0 0 1 0 1H4v12h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H3V8h-.5a.5.5 0 0 1 0-1zm13.75 0A2.75 2.75 0 0 1 21 9.75v8.5A2.75 2.75 0 0 1 18.25 21h-8.5A2.75 2.75 0 0 1 7 18.25v-8.5A2.75 2.75 0 0 1 9.75 7zm-8.5 1A1.75 1.75 0 0 0 8 9.75v8.5c0 .966.784 1.75 1.75 1.75h8.5A1.75 1.75 0 0 0 20 18.25v-8.5A1.75 1.75 0 0 0 18.25 8zM20.5 2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V4H8v.5a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 1 0V3h12v-.5a.5.5 0 0 1 .5-.5");
}
</style><path class="jcs_5zlad"/>`,
		"fallback": "fluent:square-width-height-24-light",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cl0_woxrl.css';
import '../../css/x/xofnc5lji.css';
import '../../css/n/nyun03hrh.css';
import '../../css/u/uolhwebdy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGHf0R5cWP" clipPathUnits="userSpaceOnUse"><path class="cl0_woxrl"/></clipPath></defs><path class="xofnc5lji"/><g clip-path="url(#SVGHf0R5cWP)"><path class="nyun03hrh"/></g><path class="uolhwebdy"/></g>`,
		"fallback": "kubai-duotone:submarine",
	});
}

export default Component;

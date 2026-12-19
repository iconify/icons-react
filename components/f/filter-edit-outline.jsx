import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e7zxtkycc.css';
import '../../css/r/rykw-9xrb.css';
import '../../css/s/s4f_cbbky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e7zxtkycc"/><path class="rykw-9xrb"/><path class="s4f_cbbky"/></g>`,
		"fallback": "fmicon:filter-edit-outline",
	});
}

export default Component;

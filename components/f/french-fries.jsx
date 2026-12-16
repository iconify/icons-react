import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/eg0tcxqwl.css';
import '../../css/w/wug3f6bvb.css';
import '../../css/m/mbcsmbbtw.css';
import '../../css/i/irs5cibsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="eg0tcxqwl wm-shadow"/><path class="wm-shadow wug3f6bvb"/><path class="mbcsmbbtw"/><path class="irs5cibsi"/></g>`,
		"fallback": "withicons-brutal:french-fries",
	});
}

export default Component;

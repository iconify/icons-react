import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/w4zb67b8c.css';
import '../../css/y/yh_-lubta.css';
import '../../css/g/g4dcm3bui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="w4zb67b8c wm-shadow"/><path class="wm-shadow yh_-lubta"/><path class="g4dcm3bui"/></g>`,
		"fallback": "withicons-brutal:trending-up-down",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/of57rpi0f.css';
import '../../css/y/y_qh1yaft.css';
import '../../css/k/kotw6ob8f.css';
import '../../css/u/uaygjbbnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="of57rpi0f wm-shadow"/><path class="wm-shadow y_qh1yaft"/><path class="kotw6ob8f"/><path class="uaygjbbnp"/></g>`,
		"fallback": "withicons-brutal:arrow-big-left",
	});
}

export default Component;

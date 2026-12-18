import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/d/dt6-2sawq.css';
import '../../css/y/yp5we7iam.css';
import '../../css/h/hmyep1bvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="dt6-2sawq"/><path class="yp5we7iam"/><path class="hmyep1bvo"/></g>`,
		"fallback": "biskit:download-2",
	});
}

export default Component;

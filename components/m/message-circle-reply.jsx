import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wxwl6_qzl.css';
import '../../css/x/x5ac3bb4h.css';
import '../../css/y/ysotgibkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wxwl6_qzl"/><path class="wm-a x5ac3bb4h"/><path class="wm-a ysotgibkr"/></g>`,
		"fallback": "withicons:message-circle-reply",
	});
}

export default Component;

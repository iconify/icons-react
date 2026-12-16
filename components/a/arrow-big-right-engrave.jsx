import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rd_j34bvo.css';
import '../../css/z/z9w5pfbdy.css';
import '../../css/r/ry7l5732u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="rd_j34bvo"/><path class="wm-shadow z9w5pfbdy"/><path class="ry7l5732u"/></g>`,
		"fallback": "withicons:arrow-big-right-engrave",
	});
}

export default Component;

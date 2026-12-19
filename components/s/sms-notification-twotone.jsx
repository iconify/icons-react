import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ay0cowbjk.css';
import '../../css/o/owfyed2sb.css';
import '../../css/p/pdjkvzb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ay0cowbjk"/><path class="owfyed2sb"/><path class="pdjkvzb_x"/></g>`,
		"fallback": "fmicon:sms-notification-twotone",
	});
}

export default Component;

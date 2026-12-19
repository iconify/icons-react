import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g9onm1doq.css';
import '../../css/w/wn1ykp_dn.css';
import '../../css/m/m473s_b2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g9onm1doq"/><path class="g9onm1doq"/><path class="wn1ykp_dn"/><path class="m473s_b2a"/></g>`,
		"fallback": "fmicon:sms-notification-bulk",
	});
}

export default Component;

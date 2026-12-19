import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g9onm1doq.css';
import '../../css/w/wuycr8qmy.css';
import '../../css/m/m473s_b2a.css';
import '../../css/o/otoabp0ui.css';
import '../../css/w/wv1y6cbru.css';
import '../../css/y/yy425pb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g9onm1doq"/><path class="g9onm1doq"/><path class="wuycr8qmy"/><path class="m473s_b2a"/></g><path class="otoabp0ui"/><path class="wv1y6cbru"/><path class="yy425pb7g"/></g>`,
		"fallback": "fmicon:sms-notification-duotone",
	});
}

export default Component;

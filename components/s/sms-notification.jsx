import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/a/ay0cowbjk.css';
import '../../css/a/azl22vbap.css';
import '../../css/t/tigcffbmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ay0cowbjk"/><path class="azl22vbap"/><path class="tigcffbmq"/></g>`,
		"fallback": "fmicon:sms-notification",
	});
}

export default Component;

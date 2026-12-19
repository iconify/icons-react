import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xsyq4rb9b.css';
import '../../css/z/z351d-buf.css';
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
		"content": `<g class="j7fmnlb4r"><path class="xsyq4rb9b"/><path class="z351d-buf"/><path class="azl22vbap"/><path class="tigcffbmq"/></g>`,
		"fallback": "fmicon:sms-notification-broken",
	});
}

export default Component;

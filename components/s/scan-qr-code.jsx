import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/m_x8q4bzj.css';
import '../../css/x/xl-ngvbpl.css';
import '../../css/e/e87kp6bby.css';
import '../../css/r/rpfv3s0vj.css';
import '../../css/n/np-wzjyrh.css';
import '../../css/o/oew2gqqqq.css';
import '../../css/y/yj516mbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="m_x8q4bzj"/><path class="xl-ngvbpl"/><path class="e87kp6bby"/><path class="rpfv3s0vj"/><path class="np-wzjyrh"/><path class="oew2gqqqq"/><path class="yj516mbht"/></g>`,
		"fallback": "matita:scan-qr-code",
	});
}

export default Component;

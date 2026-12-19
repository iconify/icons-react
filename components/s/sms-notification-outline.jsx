import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qqo8e-pju.css';
import '../../css/m/m473s_b2a.css';
import '../../css/i/i136u9b5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qqo8e-pju"/><path class="m473s_b2a"/><path class="i136u9b5w"/></g>`,
		"fallback": "fmicon:sms-notification-outline",
	});
}

export default Component;

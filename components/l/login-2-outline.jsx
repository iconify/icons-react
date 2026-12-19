import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e3cjk6bzz.css';
import '../../css/i/ihpn8ek8a.css';
import '../../css/u/uyzfcrbnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e3cjk6bzz"/><path class="ihpn8ek8a"/><path class="uyzfcrbnn"/></g>`,
		"fallback": "fmicon:login-2-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xm9izwb1o.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/s/sk7mcjbbx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xm9izwb1o"/><path class="e_jvt6jrv"/><path class="sk7mcjbbx"/></g>`,
		"fallback": "kubai-line:walker",
	});
}

export default Component;

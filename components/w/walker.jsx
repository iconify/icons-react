import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iu6vq0bkh.css';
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
		"content": `<g class="ft5dv1b6b"><path class="iu6vq0bkh"/><path class="e_jvt6jrv"/><path class="sk7mcjbbx"/></g>`,
		"fallback": "kubai-line:walker",
	});
}

export default Component;

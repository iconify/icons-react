import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aih0p4bvr.css';
import '../../css/i/iw0alk0kc.css';
import '../../css/w/wg-tzccqp.css';
import '../../css/h/h_qbrubcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="aih0p4bvr wm-shadow"/><path class="iw0alk0kc wm-shadow"/><path class="wg-tzccqp"/><path class="h_qbrubcq"/></g>`,
		"fallback": "withicons-brutal:feather",
	});
}

export default Component;

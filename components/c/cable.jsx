import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/gxnyyqbbw.css';
import '../../css/e/e94o6fbcp.css';
import '../../css/o/o1fw7zbcr.css';
import '../../css/n/n7l8ckwps.css';
import '../../css/u/uch2ocb9v.css';
import '../../css/l/l7b5_lbyi.css';
import '../../css/x/xffqqyt4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="gxnyyqbbw wm-shadow"/><path class="e94o6fbcp"/><path class="o1fw7zbcr wm-a"/><path class="n7l8ckwps wm-a"/><path class="uch2ocb9v wm-a"/><path class="l7b5_lbyi"/><path class="wm-a xffqqyt4y"/></g>`,
		"fallback": "withicons-retro:cable",
	});
}

export default Component;

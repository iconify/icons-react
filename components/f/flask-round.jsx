import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/q/q2gwzbycm.css';
import '../../css/l/l9q4_zbky.css';
import '../../css/b/bh9ns5j_w.css';
import '../../css/i/ihe-_ricp.css';
import '../../css/q/qo5t3sb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="q2gwzbycm wm-shadow"/><path class="l9q4_zbky wm-shadow"/><path class="bh9ns5j_w"/><path class="ihe-_ricp"/><path class="qo5t3sb0l"/></g>`,
		"fallback": "withicons-brutal:flask-round",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xeo0aac8q.css';
import '../../css/r/r0iu8_b3w.css';
import '../../css/l/lqr3dvb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xeo0aac8q"/><path class="r0iu8_b3w wm-shadow"/><path class="lqr3dvb0o"/></g>`,
		"fallback": "withicons-brutal:a-arrow-up",
	});
}

export default Component;

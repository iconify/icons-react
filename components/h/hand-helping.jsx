import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/d/d2vf88bqd.css';
import '../../css/s/s2ogvmbgt.css';
import '../../css/q/qr296fb8c.css';
import '../../css/w/wqkkqq_xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="d2vf88bqd wm-shadow"/><path class="s2ogvmbgt wm-shadow"/><path class="qr296fb8c"/><path class="wqkkqq_xo"/></g>`,
		"fallback": "withicons-brutal:hand-helping",
	});
}

export default Component;

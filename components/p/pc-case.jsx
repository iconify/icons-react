import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xvy6rjb2u.css';
import '../../css/w/wr2qd-bdq.css';
import '../../css/b/baac82yxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xvy6rjb2u"/><path class="wr2qd-bdq"/><path class="baac82yxz"/></g>`,
		"fallback": "kubai-line:pc-case",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cextewm6n.css';
import '../../css/u/uiy1381ty.css';
import '../../css/s/syfo58bpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="cextewm6n"/><path class="uiy1381ty"/><path class="syfo58bpz"/></g>`,
		"fallback": "kubai-line:message-circle-question",
	});
}

export default Component;

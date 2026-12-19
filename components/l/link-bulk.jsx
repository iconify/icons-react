import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/npqhigm9x.css';
import '../../css/x/xgbtrbcdy.css';
import '../../css/y/y4rkxjiry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="npqhigm9x"/><path class="xgbtrbcdy"/><path class="y4rkxjiry"/></g>`,
		"fallback": "fmicon:link-bulk",
	});
}

export default Component;

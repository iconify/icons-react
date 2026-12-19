import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hq1d47jdo.css';
import '../../css/i/i6xyasbfm.css';
import '../../css/y/y46gribru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hq1d47jdo"/><path class="i6xyasbfm"/><path class="y46gribru"/></g>`,
		"fallback": "fmicon:send-2-bulk",
	});
}

export default Component;

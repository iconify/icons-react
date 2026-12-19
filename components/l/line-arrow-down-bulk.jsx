import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r_ts_rb3u.css';
import '../../css/y/yu-s_wjlz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r_ts_rb3u"/><path class="yu-s_wjlz"/></g>`,
		"fallback": "fmicon:line-arrow-down-bulk",
	});
}

export default Component;

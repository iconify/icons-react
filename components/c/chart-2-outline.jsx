import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/l/ljjs_5bks.css';
import '../../css/t/tz6_7sxvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="ljjs_5bks"/><path class="tz6_7sxvp"/></g>`,
		"fallback": "fmicon:chart-2-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/ste36qbdt.css';
import '../../css/v/v-f14bc8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ste36qbdt"/><path class="v-f14bc8j"/></g>`,
		"fallback": "fmicon:monitor-mobbile-bold",
	});
}

export default Component;

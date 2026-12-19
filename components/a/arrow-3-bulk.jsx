import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f1r212ifa.css';
import '../../css/k/kwqzm_y3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f1r212ifa"/><path class="kwqzm_y3u"/></g>`,
		"fallback": "fmicon:arrow-3-bulk",
	});
}

export default Component;

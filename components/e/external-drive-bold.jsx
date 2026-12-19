import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nnfs-3f3u.css';
import '../../css/w/wlckycbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nnfs-3f3u"/><path class="wlckycbdy"/></g>`,
		"fallback": "fmicon:external-drive-bold",
	});
}

export default Component;

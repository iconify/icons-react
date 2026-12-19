import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i3qigib_v.css';
import '../../css/l/lsbyrbcyh.css';
import '../../css/x/xvmsayuoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i3qigib_v"/><path class="lsbyrbcyh"/><path class="xvmsayuoz"/></g>`,
		"fallback": "fmicon:sidebar-top-outline",
	});
}

export default Component;

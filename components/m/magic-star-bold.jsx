import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/put8khabd.css';
import '../../css/w/wyzhszmhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="put8khabd"/><path class="wyzhszmhk"/></g>`,
		"fallback": "fmicon:magic-star-bold",
	});
}

export default Component;

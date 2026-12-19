import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t--h-bckk.css';
import '../../css/x/xdctylwvb.css';
import '../../css/t/tge1j1j0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t--h-bckk"/><path class="xdctylwvb"/><path class="tge1j1j0f"/></g>`,
		"fallback": "fmicon:heart-tick-outline",
	});
}

export default Component;

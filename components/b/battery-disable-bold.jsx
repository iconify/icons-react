import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/v/vmyo12fac.css';
import '../../css/v/v1vjqt_gk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q9_m3jb2i"/><path class="vmyo12fac"/><path class="v1vjqt_gk"/></g>`,
		"fallback": "fmicon:battery-disable-bold",
	});
}

export default Component;

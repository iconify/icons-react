import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/u_lmcdb3r.css';
import '../../css/l/lguq2oa1a.css';
import '../../css/s/s_8kazbqk.css';
import '../../css/v/vm-3mxb3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="u_lmcdb3r"/><path class="lguq2oa1a"/><path class="s_8kazbqk"/><path class="vm-3mxb3d"/></g>`,
		"fallback": "fmicon:flash-outline",
	});
}

export default Component;

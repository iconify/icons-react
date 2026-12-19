import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f97fdjbxp.css';
import '../../css/e/eph0albhn.css';
import '../../css/i/iux1t_b4x.css';
import '../../css/q/q-nhattkc.css';
import '../../css/j/jfd6zvbtl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f97fdjbxp"/><path class="eph0albhn"/><path class="iux1t_b4x"/><path class="q-nhattkc"/><path class="jfd6zvbtl"/></g>`,
		"fallback": "fmicon:coin-2-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tv3t_rb9q.css';
import '../../css/q/qac_b8glr.css';
import '../../css/r/rj294kboe.css';
import '../../css/m/m5e4ylblh.css';
import '../../css/r/ry_n2qukp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tv3t_rb9q"/><path class="qac_b8glr"/><path class="rj294kboe"/><path class="m5e4ylblh"/><path class="ry_n2qukp"/></g>`,
		"fallback": "fmicon:cloud-fog-outline",
	});
}

export default Component;

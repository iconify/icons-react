import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rqkez1znf.css';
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
		"content": `<g class="cuyn6tgcc"><path class="rqkez1znf"/><path class="rj294kboe"/><path class="m5e4ylblh"/><path class="ry_n2qukp"/></g>`,
		"fallback": "fmicon:cloud-fog-bold",
	});
}

export default Component;

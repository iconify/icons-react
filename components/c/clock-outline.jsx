import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g3i0nxcqn.css';
import '../../css/t/trg1_3bvt.css';
import '../../css/w/wrdu40azl.css';
import '../../css/p/pow82sbxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g3i0nxcqn"/><path class="trg1_3bvt"/><path class="wrdu40azl"/><path class="pow82sbxc"/></g>`,
		"fallback": "fmicon:clock-outline",
	});
}

export default Component;

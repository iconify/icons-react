import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e0y-u0byc.css';
import '../../css/m/m8zyuwz4s.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/v/vth2ff_wg.css';
import '../../css/z/za85lxbfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e0y-u0byc"/><path class="m8zyuwz4s"/><path class="h7wqe9wcf"/><path class="vth2ff_wg"/><path class="za85lxbfr"/></g>`,
		"fallback": "biskit:money-clock",
	});
}

export default Component;

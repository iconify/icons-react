import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yuh4s2bik.css';
import '../../css/m/mzq5kjdux.css';
import '../../css/v/vww6wcb0n.css';
import '../../css/v/vuyq2d-kp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yuh4s2bik"/><path class="mzq5kjdux"/><path class="vww6wcb0n"/><path class="vuyq2d-kp"/></g>`,
		"fallback": "fmicon:wifi-square-bulk",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mzq5kjdux.css';
import '../../css/o/otwu5comp.css';
import '../../css/v/vuyq2d-kp.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mzq5kjdux"/><path class="otwu5comp"/><path class="vuyq2d-kp"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:wifi-square-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/es2i8-beb.css';
import '../../css/p/pybghdbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="es2i8-beb"/><path class="pybghdbqx"/></g>`,
		"fallback": "fmicon:radar-2-outline",
	});
}

export default Component;

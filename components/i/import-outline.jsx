import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hsq7oxxzs.css';
import '../../css/t/trdsknprt.css';
import '../../css/c/c5ahy97cz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hsq7oxxzs"/><path class="trdsknprt"/><path class="c5ahy97cz"/></g>`,
		"fallback": "fmicon:import-outline",
	});
}

export default Component;

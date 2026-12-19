import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/ciq8008-g.css';
import '../../css/l/l0lmomi-d.css';
import '../../css/t/t39c5ebio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ciq8008-g"/><path class="l0lmomi-d"/><path class="t39c5ebio"/></g>`,
		"fallback": "fmicon:import",
	});
}

export default Component;

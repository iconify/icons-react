import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tol51abhp.css';
import '../../css/j/j5825tbqa.css';
import '../../css/o/opgh-pbxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="tol51abhp"/><path class="j5825tbqa"/><path class="opgh-pbxp"/></g>`,
		"fallback": "nodo:food-processor",
	});
}

export default Component;

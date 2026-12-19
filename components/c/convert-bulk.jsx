import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rh_4_-2ku.css';
import '../../css/h/hlavmiexm.css';
import '../../css/w/w5r0y6tec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rh_4_-2ku"/><path class="hlavmiexm"/><path class="w5r0y6tec"/></g>`,
		"fallback": "fmicon:convert-bulk",
	});
}

export default Component;

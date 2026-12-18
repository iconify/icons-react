import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wbzlxybnr.css';
import '../../css/l/lbm2-fbii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wbzlxybnr"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="lbm2-fbii"/></g>`,
		"fallback": "nodo:boarding-gate",
	});
}

export default Component;

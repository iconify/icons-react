import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/asa1f73zr.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="asa1f73zr"/><line x1="5" x2="5" y1="9.5" y2="14.5"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:graduation-cap-check",
	});
}

export default Component;

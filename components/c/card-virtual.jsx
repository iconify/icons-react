import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ksu3j_03s.css';
import '../../css/y/yvfhaebug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ksu3j_03s"/><line x1="2.5" x2="19.5" y1="8" y2="8"/><path class="yvfhaebug"/></g>`,
		"fallback": "nodo:card-virtual",
	});
}

export default Component;

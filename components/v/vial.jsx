import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mla6qacwj.css';
import '../../css/z/zhh72mbla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mla6qacwj"/><path class="zhh72mbla"/><line x1="8" x2="16" y1="12.25" y2="12.25"/><line x1="8" x2="16" y1="17.75" y2="17.75"/></g>`,
		"fallback": "nodo:vial",
	});
}

export default Component;

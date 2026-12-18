import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5yqujbuf.css';
import '../../css/r/r0ou64hec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="u5yqujbuf"/><line x1="7.5" x2="7.5" y1="13.5" y2="16"/><line x1="12" x2="12" y1="13.5" y2="16"/><path class="r0ou64hec"/></g>`,
		"fallback": "nodo:agent",
	});
}

export default Component;

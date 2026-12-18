import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/k/kk3jlac8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ji76vwbno"/><path class="kk3jlac8b"/><line x1="12.5" x2="17" y1="15" y2="15"/></g>`,
		"fallback": "nodo:terminal",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mps8v10wo.css';
import '../../css/u/u72c4tbzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="mps8v10wo"/><path class="u72c4tbzk"/></g>`,
		"fallback": "nodo:credits",
	});
}

export default Component;

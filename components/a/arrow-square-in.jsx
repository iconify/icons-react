import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x47k-bw1r.css';
import '../../css/g/gjijek4_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x47k-bw1r"/><line x1="4" x2="12.5" y1="4" y2="12.5"/><path class="gjijek4_k"/></g>`,
		"fallback": "nodo:arrow-square-in",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ep6_1obbs.css';
import '../../css/t/t4ztcw-bw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ep6_1obbs"/><line x1="6.25" x2="17.75" y1="8.5" y2="8.5"/><path class="t4ztcw-bw"/><line x1="12" x2="12" y1="12" y2="15.5"/></g>`,
		"fallback": "nodo:hair-clipper",
	});
}

export default Component;

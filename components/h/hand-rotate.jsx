import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6g1jgnze.css';
import '../../css/i/iy03scbyy.css';
import '../../css/m/m7kd8ooxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k6g1jgnze"/><line x1="11" x2="11" y1="14.5" y2="16.75"/><path class="iy03scbyy"/><path class="m7kd8ooxz"/></g>`,
		"fallback": "nodo:hand-rotate",
	});
}

export default Component;

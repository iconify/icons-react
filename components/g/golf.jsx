import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy4eh5b3h.css';
import '../../css/b/bkvxchb8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gy4eh5b3h"/><line x1="10.5" x2="10.5" y1="3" y2="18"/><path class="bkvxchb8l"/></g>`,
		"fallback": "nodo:golf",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdjk1b6ev.css';
import '../../css/n/nzsljkb3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gdjk1b6ev"/><path class="nzsljkb3t"/></g>`,
		"fallback": "nodo:toothbrush",
	});
}

export default Component;

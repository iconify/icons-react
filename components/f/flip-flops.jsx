import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/paicrj1eg.css';
import '../../css/u/u9cg_-b9e.css';
import '../../css/f/fy-xnhb3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="paicrj1eg"/><path class="u9cg_-b9e"/><path class="fy-xnhb3m"/></g>`,
		"fallback": "nodo:flip-flops",
	});
}

export default Component;

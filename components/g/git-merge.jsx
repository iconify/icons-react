import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/m/m-6tq_x6h.css';
import '../../css/s/swrdq6bld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="m-6tq_x6h"/><line x1="6.5" x2="6.5" y1="7.75" y2="21"/><path class="swrdq6bld"/></g>`,
		"fallback": "nodo:git-merge",
	});
}

export default Component;

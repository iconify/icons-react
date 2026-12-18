import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qxknl4b5d.css';
import '../../css/z/z5bpcmb5q.css';
import '../../css/j/j-xi_x97k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="qxknl4b5d"/><path class="z5bpcmb5q"/><rect class="j-xi_x97k"/><line x1="16" x2="17.5" y1="9.5" y2="21"/></g>`,
		"fallback": "nodo:hiking",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k6doesqnh.css';
import '../../css/s/spr04bbtp.css';
import '../../css/c/coifb-bel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="k6doesqnh"/><line x1="11.46" x2="7.59" y1="12.54" y2="16.41"/><circle class="spr04bbtp"/><path class="coifb-bel"/></g>`,
		"fallback": "nodo:rattle",
	});
}

export default Component;

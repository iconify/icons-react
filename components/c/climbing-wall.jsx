import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pg5nzgxkb.css';
import '../../css/i/i1s4-zreh.css';
import '../../css/m/m4_lpntjr.css';
import '../../css/k/ke29kbczg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pg5nzgxkb"/><path class="i1s4-zreh"/><circle class="m4_lpntjr"/><path class="ke29kbczg"/></g>`,
		"fallback": "nodo:climbing-wall",
	});
}

export default Component;

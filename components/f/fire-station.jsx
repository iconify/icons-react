import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmwzms-dy.css';
import '../../css/u/uq9y76b_h.css';
import '../../css/r/rphpf0b1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zmwzms-dy"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><path class="uq9y76b_h"/><line x1="6.5" x2="17.5" y1="18" y2="18"/><path class="rphpf0b1r"/></g>`,
		"fallback": "nodo:fire-station",
	});
}

export default Component;

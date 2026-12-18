import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ur4vhqb1l.css';
import '../../css/p/pnjn-obxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ur4vhqb1l"/><line x1="4.25" x2="9.25" y1="9.5" y2="9.5"/><path class="pnjn-obxt"/><line x1="15.15" x2="17.65" y1="11.25" y2="14.75"/><line x1="17.65" x2="15.15" y1="11.25" y2="14.75"/></g>`,
		"fallback": "nodo:math-function",
	});
}

export default Component;

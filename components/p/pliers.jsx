import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3ayrybwu.css';
import '../../css/s/s2ny7rbmr.css';
import '../../css/n/nq-qjww1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p3ayrybwu"/><line x1="12" x2="12" y1="5.5" y2="9.25"/><circle class="s2ny7rbmr"/><path class="nq-qjww1n"/></g>`,
		"fallback": "nodo:pliers",
	});
}

export default Component;

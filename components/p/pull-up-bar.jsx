import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwe-9d8rn.css';
import '../../css/m/min3ynbja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="mwe-9d8rn"/><path class="min3ynbja"/><line x1="4" x2="20" y1="9.5" y2="9.5"/><line x1="4" x2="4" y1="7" y2="12"/><line x1="20" x2="20" y1="7" y2="12"/></g>`,
		"fallback": "nodo:pull-up-bar",
	});
}

export default Component;

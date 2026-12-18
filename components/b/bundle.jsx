import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qpqrn7cnj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qpqrn7cnj"/><line x1="7" x2="17" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="21"/><line x1="3" x2="21" y1="16.5" y2="16.5"/></g>`,
		"fallback": "nodo:bundle",
	});
}

export default Component;

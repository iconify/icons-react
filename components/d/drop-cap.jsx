import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0kephoem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c0kephoem"/><line x1="4.72" x2="10.28" y1="10.5" y2="10.5"/><line x1="15" x2="20.5" y1="4.5" y2="4.5"/><line x1="15" x2="20.5" y1="9.25" y2="9.25"/><line x1="15" x2="20.5" y1="14" y2="14"/><line x1="3.5" x2="20.5" y1="19" y2="19"/></g>`,
		"fallback": "nodo:drop-cap",
	});
}

export default Component;

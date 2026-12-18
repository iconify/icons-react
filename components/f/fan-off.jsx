import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bh1qu-w7q.css';
import '../../css/u/uklxhcc0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bh1qu-w7q"/><path class="uklxhcc0n"/><line x1="12" x2="12" y1="16" y2="20.75"/><line x1="8.5" x2="15.5" y1="20.75" y2="20.75"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:fan-off",
	});
}

export default Component;

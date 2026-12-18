import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zu602qb5n.css';
import '../../css/q/qm7gfnbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zu602qb5n"/><line x1="3.5" x2="20.5" y1="8.5" y2="8.5"/><path class="qm7gfnbkz"/></g>`,
		"fallback": "nodo:diaper",
	});
}

export default Component;

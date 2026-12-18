import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1lg_lb8i.css';
import '../../css/u/u56sy5bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t1lg_lb8i"/><line x1="2.75" x2="21.25" y1="20" y2="20"/><path class="u56sy5bbe"/></g>`,
		"fallback": "nodo:tent",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gfys-p5ma.css';
import '../../css/c/cklwgcw1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gfys-p5ma"/><line x1="10.5" x2="10.5" y1="5" y2="17.5"/><line x1="13.5" x2="13.5" y1="5" y2="17.5"/><path class="cklwgcw1a"/></g>`,
		"fallback": "nodo:waterfall",
	});
}

export default Component;

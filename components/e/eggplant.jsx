import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x1ob6mbwy.css';
import '../../css/l/l8mf0bcpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x1ob6mbwy"/><path class="l8mf0bcpz"/><line x1="17.41" x2="19.07" y1="5.47" y2="3.1"/></g>`,
		"fallback": "nodo:eggplant",
	});
}

export default Component;

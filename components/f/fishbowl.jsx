import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uklxbdb2g.css';
import '../../css/a/a9sf43b1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uklxbdb2g"/><path class="a9sf43b1x"/></g>`,
		"fallback": "nodo:fishbowl",
	});
}

export default Component;

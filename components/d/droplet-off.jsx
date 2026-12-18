import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uof4xh_2m.css';
import '../../css/u/uwz2d_umm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uof4xh_2m"/><path class="uwz2d_umm"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:droplet-off",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nnj2squ0r.css';
import '../../css/m/m0smasb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nnj2squ0r"/><path class="m0smasb5g"/><line x1="5" x2="5" y1="9.5" y2="14.5"/></g>`,
		"fallback": "nodo:graduation-cap",
	});
}

export default Component;

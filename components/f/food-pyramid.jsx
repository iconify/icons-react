import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/alk901d-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="alk901d-d"/><line x1="8.73" x2="15.27" y1="9.5" y2="9.5"/><line x1="5.73" x2="18.27" y1="15" y2="15"/></g>`,
		"fallback": "nodo:food-pyramid",
	});
}

export default Component;

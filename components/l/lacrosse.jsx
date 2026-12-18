import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wtf4isukd.css';
import '../../css/m/m-6tq_x6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wtf4isukd"/><circle class="m-6tq_x6h"/></g>`,
		"fallback": "nodo:lacrosse",
	});
}

export default Component;

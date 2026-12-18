import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxmmlhbtw.css';
import '../../css/m/m-6tq_x6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bxmmlhbtw"/><circle class="m-6tq_x6h"/></g>`,
		"fallback": "nodo:baseball-bat",
	});
}

export default Component;

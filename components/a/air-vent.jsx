import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evkq-fjbv.css';
import '../../css/p/puc91nb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="evkq-fjbv"/><path class="puc91nb4v"/></g>`,
		"fallback": "nodo:air-vent",
	});
}

export default Component;

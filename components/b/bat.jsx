import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9zn84b6h.css';
import '../../css/u/ucx9hobjr.css';
import '../../css/m/moljrvb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p9zn84b6h"/><circle class="ucx9hobjr"/><circle class="moljrvb-h"/></g>`,
		"fallback": "nodo:bat",
	});
}

export default Component;

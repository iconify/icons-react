import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/akgulqb6y.css';
import '../../css/n/no-xaab-v.css';
import '../../css/y/ygej9y0gk.css';
import '../../css/e/eowxxobpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="akgulqb6y"/><circle class="no-xaab-v"/><rect class="ygej9y0gk"/><path class="eowxxobpo"/></g>`,
		"fallback": "nodo:cash-envelope",
	});
}

export default Component;

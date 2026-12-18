import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k0jgha3aw.css';
import '../../css/m/mxec7-drv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k0jgha3aw"/><path class="mxec7-drv"/><line x1="18" x2="20.5" y1="5.5" y2="3"/></g>`,
		"fallback": "nodo:chart-3d",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nwm-7ab1y.css';
import '../../css/s/st_g3bc2e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nwm-7ab1y"/><path class="st_g3bc2e"/><line x1="5.7" x2="18.3" y1="14" y2="14"/></g>`,
		"fallback": "nodo:step-stool",
	});
}

export default Component;

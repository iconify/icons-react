import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sxzyc6b6r.css';
import '../../css/r/rsecp4vvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sxzyc6b6r"/><line x1="10.5" x2="20" y1="10.5" y2="20"/><path class="rsecp4vvk"/></g>`,
		"fallback": "nodo:arrow-circle-out-down-right",
	});
}

export default Component;

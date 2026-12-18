import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxtcyzb3k.css';
import '../../css/r/rkq51644r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pxtcyzb3k"/><path class="rkq51644r"/></g>`,
		"fallback": "nodo:heart-monitor",
	});
}

export default Component;

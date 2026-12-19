import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/idn0l-hmi.css';
import '../../css/h/hs5bzzs6p.css';
import '../../css/c/csdvbdcru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="idn0l-hmi"/><path class="hs5bzzs6p"/><path class="csdvbdcru"/></g>`,
		"fallback": "fmicon:logout",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/lttwebcdz.css';
import '../../css/l/lo_hhnbpg.css';
import '../../css/k/kva043bzk.css';
import '../../css/j/jsib7toix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="lttwebcdz"/><path class="lo_hhnbpg"/><path class="kva043bzk"/><path class="jsib7toix"/></g>`,
		"fallback": "fmicon:watch",
	});
}

export default Component;

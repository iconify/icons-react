import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k_p-q-bxo.css';
import '../../css/p/p2n6ndbrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="k_p-q-bxo"/><path class="p2n6ndbrw"/></g>`,
		"fallback": "fmicon:dash-dash-twotone",
	});
}

export default Component;

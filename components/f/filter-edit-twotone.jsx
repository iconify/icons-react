import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dhytr074o.css';
import '../../css/u/u8s2g6bxj.css';
import '../../css/i/idfl8xrux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dhytr074o"/><path class="u8s2g6bxj"/><path class="idfl8xrux"/></g>`,
		"fallback": "fmicon:filter-edit-twotone",
	});
}

export default Component;

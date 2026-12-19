import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m6bc7rb-w.css';
import '../../css/d/dtvjouc9z.css';
import '../../css/u/u9prk0bvw.css';
import '../../css/j/jp3x6ibiu.css';
import '../../css/b/bhhrc_b6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="m6bc7rb-w"/><path class="dtvjouc9z"/><path class="u9prk0bvw"/><path class="jp3x6ibiu"/><path class="bhhrc_b6z"/></g>`,
		"fallback": "fmicon:cloud-connection-twotone",
	});
}

export default Component;

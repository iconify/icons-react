import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/i/iyp_1kjhm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="d1-63ob8i"/><path class="iyp_1kjhm"/></g>`,
		"fallback": "fmicon:document-normal-twotone",
	});
}

export default Component;

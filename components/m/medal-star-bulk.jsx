import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h4fwun4_v.css';
import '../../css/d/dxgsu15_a.css';
import '../../css/e/exzgzbbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h4fwun4_v"/><path class="dxgsu15_a"/><path class="exzgzbbka"/></g>`,
		"fallback": "fmicon:medal-star-bulk",
	});
}

export default Component;

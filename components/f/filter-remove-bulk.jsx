import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/frwnyh_kd.css';
import '../../css/g/gg8vlnblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="frwnyh_kd"/><path class="gg8vlnblt"/></g>`,
		"fallback": "fmicon:filter-remove-bulk",
	});
}

export default Component;

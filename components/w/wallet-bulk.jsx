import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hmnllr16a.css';
import '../../css/n/nse2gjbxc.css';
import '../../css/n/nlfqqub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hmnllr16a"/><path class="nse2gjbxc"/><path class="nlfqqub6j"/></g>`,
		"fallback": "fmicon:wallet-bulk",
	});
}

export default Component;

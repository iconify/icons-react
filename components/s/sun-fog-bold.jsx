import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/usz0urbdr.css';
import '../../css/s/se160sn8n.css';
import '../../css/s/sm-76hbtl.css';
import '../../css/t/tgf0rdbox.css';
import '../../css/l/l3l2d1p_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="usz0urbdr"/><path class="se160sn8n"/><path class="sm-76hbtl"/><path class="tgf0rdbox"/><path class="l3l2d1p_j"/></g>`,
		"fallback": "fmicon:sun-fog-bold",
	});
}

export default Component;

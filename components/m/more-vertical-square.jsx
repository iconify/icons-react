import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/w5vo61bxp.css';
import '../../css/m/mp8c9ub0r.css';
import '../../css/h/hkm_mrrzu.css';
import '../../css/p/p6q_u-fxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="w5vo61bxp"/><path class="mp8c9ub0r"/><path class="hkm_mrrzu"/><path class="p6q_u-fxz"/></g>`,
		"fallback": "biskit:more-vertical-square",
	});
}

export default Component;

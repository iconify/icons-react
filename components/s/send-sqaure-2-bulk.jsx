import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ur8eqnrlv.css';
import '../../css/s/sc413xb2r.css';
import '../../css/m/m76oyylwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ur8eqnrlv"/><path class="sc413xb2r"/><path class="m76oyylwm"/></g>`,
		"fallback": "fmicon:send-sqaure-2-bulk",
	});
}

export default Component;

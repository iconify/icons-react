import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hwg2tvbsf.css';
import '../../css/x/xheme-bxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hwg2tvbsf"/><path class="xheme-bxj"/></g>`,
		"fallback": "fmicon:user-bulk",
	});
}

export default Component;

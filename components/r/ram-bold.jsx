import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gu7m-nb0x.css';
import '../../css/b/bfy9gac_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gu7m-nb0x"/><path class="bfy9gac_p"/></g>`,
		"fallback": "fmicon:ram-bold",
	});
}

export default Component;

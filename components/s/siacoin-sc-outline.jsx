import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m2r18pbyn.css';
import '../../css/l/la54dv5xf.css';
import '../../css/a/a5yjidufv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m2r18pbyn"/><path class="la54dv5xf"/><path class="a5yjidufv"/></g>`,
		"fallback": "fmicon:siacoin-sc-outline",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/l/lf93qjb_t.css';
import '../../css/m/m-9faqbdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="lf93qjb_t"/><path class="m-9faqbdz"/></g>`,
		"fallback": "fmicon:picture-frame-outline",
	});
}

export default Component;

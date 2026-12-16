import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q3y0jftgw.css';
import '../../css/z/zqqr_-5vd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q3y0jftgw secondary"/><path class="primary zqqr_-5vd"/></g>`,
		"fallback": "iconaut:reframe-vertical-duotone",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tgwf3j15l.css';
import '../../css/r/rgod9ubiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tgwf3j15l"/><path class="rgod9ubiu"/></g>`,
		"fallback": "fmicon:security-bulk",
	});
}

export default Component;

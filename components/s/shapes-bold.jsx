import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/thjpcubvq.css';
import '../../css/e/e3f9naciu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="thjpcubvq"/><path class="e3f9naciu"/></g>`,
		"fallback": "fmicon:shapes-bold",
	});
}

export default Component;

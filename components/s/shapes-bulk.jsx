import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/thjpcubvq.css';
import '../../css/g/g6nj7wbwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="thjpcubvq"/><path class="g6nj7wbwr"/></g>`,
		"fallback": "fmicon:shapes-bulk",
	});
}

export default Component;

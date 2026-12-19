import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kozxoqbce.css';
import '../../css/h/hu-mzob5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kozxoqbce"/><path class="hu-mzob5s"/></g>`,
		"fallback": "fmicon:whatsapp-bulk",
	});
}

export default Component;

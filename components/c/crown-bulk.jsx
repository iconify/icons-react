import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vk6dkdr-p.css';
import '../../css/l/lls-ebczx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vk6dkdr-p"/><path class="lls-ebczx"/></g>`,
		"fallback": "fmicon:crown-bulk",
	});
}

export default Component;

import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z-vk8gb7k.css';
import '../../css/a/ai-0_9jyd.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z-vk8gb7k"/><path class="ai-0_9jyd"/></g>`,
		"fallback": "pullo:waterfall-duotone",
	});
}

export default Component;

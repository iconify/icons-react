import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tf64f-gnh.css';
import '../../css/q/qurnkv28h.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tf64f-gnh"/><path class="qurnkv28h"/></g>`,
		"fallback": "pullo:harp-duotone",
	});
}

export default Component;
